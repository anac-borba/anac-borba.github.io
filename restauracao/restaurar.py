"""
Restaura um plano de filme mudo sem inventar imagem: estabiliza, iguala a exposição, apaga a sujeira com os quadros vizinhos e refaz o tingimento.
Cada passo devolve o que mediu, para que o resultado possa ser conferido.
"""
import cv2
import numpy as np


def cinza(q):
    return cv2.cvtColor(q, cv2.COLOR_BGR2GRAY)


def moldura(quadros):
    m = np.median(np.stack([cinza(q) for q in quadros[:: max(1, len(quadros) // 20)]]), 0)
    linhas, colunas = np.where(np.percentile(m, 75, axis=1) > 20)[0], np.where(np.percentile(m, 75, axis=0) > 20)[0]
    return slice(linhas[0] + 5, linhas[-1] - 4), slice(colunas[0] + 5, colunas[-1] - 4)


def contorno(q):
    q = cv2.GaussianBlur(q.astype(np.float32), (0, 0), 1.2)
    return cv2.magnitude(cv2.Sobel(q, cv2.CV_32F, 1, 0), cv2.Sobel(q, cv2.CV_32F, 0, 1))


def pico(a, b, c):
    """Posição do máximo entre três medidas, em fração de ponto."""
    return 0 if abs(a - 2 * b + c) < 1e-9 else float(np.clip(0.5 * (a - c) / (a - 2 * b + c), -0.5, 0.5))


def tremor(g, areas, alcance=14):
    """Quanto cada quadro saiu do lugar, procurando nele o contorno do que não se mexe (a costa e a pedra)."""
    d = np.zeros((len(g), 2), np.float32)
    for _ in range(3):
        ref = contorno(np.median(np.stack(estabilizar(g, d)), 0))
        for i, q in enumerate(g):
            c, soma = contorno(q), 0
            for y0, y1, x0, x1 in areas:
                y0, x0, y1, x1 = max(y0, alcance), max(x0, alcance), min(y1, c.shape[0] - alcance), min(x1, c.shape[1] - alcance)
                soma = soma + cv2.matchTemplate(c[y0 - alcance:y1 + alcance, x0 - alcance:x1 + alcance], ref[y0:y1, x0:x1], cv2.TM_CCOEFF_NORMED)
            y, x = np.unravel_index(np.argmax(soma), soma.shape)
            fx = pico(*soma[y, x - 1:x + 2]) if 0 < x < 2 * alcance else 0
            fy = pico(*soma[y - 1:y + 2, x]) if 0 < y < 2 * alcance else 0
            d[i] = x - alcance + fx, y - alcance + fy
    return d


def estabilizar(g, d):
    h, w = g[0].shape
    return [cv2.warpAffine(q, np.float32([[1, 0, x], [0, 1, y]]), (w, h), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE) for q, (x, y) in zip(g, d)]


def igualar(g, mascara, janela=9):
    """Leva os tons da área parada de cada quadro para a média dos vizinhos."""
    p = np.array([np.percentile(q[mascara > 0], [5, 25, 50, 75, 95]) for q in g])
    alvo = np.array([np.median(p[max(0, i - janela): i + janela + 1], 0) for i in range(len(g))])
    saida = []
    for q, a, b in zip(g, p, alvo):
        ganho, soma = np.polyfit(a, b, 1)
        saida.append(np.clip(q.astype(np.float32) * np.clip(ganho, 0.8, 1.25) + soma, 0, 255))
    return saida


def trazer(de, para):
    f = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM).calc(np.uint8(para), np.uint8(de), None)
    h, w = de.shape
    y, x = np.mgrid[:h, :w].astype(np.float32)
    return cv2.remap(de, x + f[..., 0], y + f[..., 1], cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)


def limpar(g, limiar=7, area=400):
    """Apaga o ponto que só existe num quadro: difere do anterior e do próximo para o mesmo lado, e os dois concordam entre si. Onde a água já se mexe muito, a exigência sobe."""
    saida, mapas = [], []
    agito = [cv2.blur(np.abs(g[i] - g[i - 1]), (15, 15)) for i in range(1, len(g))]
    for i, q in enumerate(g):
        if i in (0, len(g) - 1):
            saida.append(q); mapas.append(np.zeros(q.shape, np.uint8)); continue
        base = cv2.medianBlur(np.uint8(q), 5).astype(np.float32)
        a, b = trazer(g[i - 1], base), trazer(g[i + 1], base)
        da, db = q - a, q - b
        acordo = np.abs(a - b)
        mexe = np.median(np.stack(agito[max(0, i - 4): i + 4]), 0)
        m = ((da * db > 0) & (np.minimum(np.abs(da), np.abs(db)) > limiar + 0.6 * acordo + 4 * np.maximum(0, mexe - 2.5))).astype(np.uint8)
        n, rot, est, _ = cv2.connectedComponentsWithStats(m, connectivity=8)
        for k in range(1, n):
            if est[k, cv2.CC_STAT_AREA] < 2 or est[k, cv2.CC_STAT_AREA] > area:
                m[rot == k] = 0
        suave = cv2.GaussianBlur(cv2.dilate(m, np.ones((5, 5), np.uint8)).astype(np.float32), (5, 5), 0)
        saida.append(q * (1 - suave) + (a + b) / 2 * suave); mapas.append(m)
    return saida, mapas


def tingimento(quadros):
    """A cor que cada tom de cinza tinha na cópia, para devolver a mesma tinta depois da limpeza."""
    c = np.concatenate([q.reshape(-1, 3)[::37] for q in quadros[::5]]).astype(np.float32)
    l = cinza(c[None].astype(np.uint8))[0]
    tabela = np.array([c[np.abs(l.astype(int) - t) <= 3].mean(0) if (np.abs(l.astype(int) - t) <= 3).sum() > 30 else [np.nan] * 3 for t in range(256)])
    for k in range(3):
        bom = ~np.isnan(tabela[:, k])
        tabela[:, k] = np.interp(range(256), np.where(bom)[0], tabela[bom, k])
        tabela[:, k] = np.convolve(np.pad(tabela[:, k], 6, 'edge'), np.ones(13) / 13, 'valid')
    return tabela


def tingir(g, tabela):
    i = np.clip(g, 0, 254.99)
    b = i.astype(int)
    f = (i - b)[..., None]
    return np.uint8(np.clip(tabela[b] * (1 - f) + tabela[b + 1] * f, 0, 255))
