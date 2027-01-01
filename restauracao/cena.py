"""Restaura um plano e mede o resultado: python cena.py trecho.mp4 INICIO FIM (em segundos)."""
import json
import sys

import cv2
import numpy as np

from restaurar import cinza, estabilizar, igualar, limpar, moldura, tingimento, tingir, tremor


def quadros_novos(caminho, inicio, fim):
    """Lê só os quadros que mudam: a cópia repete cada quadro do filme para chegar a 30 por segundo."""
    v = cv2.VideoCapture(caminho)
    fps, n, antes, saida = v.get(cv2.CAP_PROP_FPS), 0, None, []
    while True:
        ok, q = v.read()
        if not ok or n / fps > fim:
            return saida
        g = cinza(q).astype(np.float32)
        if n / fps >= inicio and (antes is None or np.abs(g - antes).mean() > 0.35):
            saida.append(q)
        antes, n = g, n + 1


def sujar(quadros, semente=3):
    """Pontos e riscos artificiais, para saber quantos a limpeza acha."""
    sorte, sujos, onde = np.random.default_rng(semente), [], []
    for q in quadros:
        h, w = q.shape
        m = np.zeros((h, w), np.uint8)
        for _ in range(12):
            x, y = int(sorte.integers(5, w - 5)), int(sorte.integers(5, h - 5))
            if sorte.random() < 0.35:
                cv2.line(m, (x, y), (x + int(sorte.integers(-3, 4)), y + int(sorte.integers(8, 30))), 1, 1)
            else:
                cv2.ellipse(m, (x, y), (int(sorte.integers(1, 5)), int(sorte.integers(1, 4))), int(sorte.integers(0, 180)), 0, 360, 1, -1)
        s = q.copy()
        s[m > 0] = s[m > 0] * 0.25 + (255 if sorte.random() < 0.6 else 5) * 0.75
        sujos.append(s)
        onde.append(m)
    return sujos, onde


def prova(limpos):
    sujos, onde = sujar(limpos)
    refeitos, mapas = limpar(sujos)
    achou = total = 0
    antes, depois, fora = [], [], []
    for i in range(1, len(limpos) - 1):
        n, rotulo = cv2.connectedComponents(onde[i])
        for k in range(1, n):
            p = rotulo == k
            if np.abs(sujos[i][p] - limpos[i][p]).mean() >= 12:
                total += 1
                achou += mapas[i][p].mean() > 0.3
        antes.append(np.abs(sujos[i] - limpos[i])[onde[i] > 0].mean())
        depois.append(np.abs(refeitos[i] - limpos[i])[onde[i] > 0].mean())
        fora.append(np.abs(refeitos[i] - limpos[i])[cv2.dilate(onde[i], np.ones((9, 9), np.uint8)) == 0].mean())
    return {'achou': int(achou), 'total': total, 'erro_antes': float(np.mean(antes)), 'erro_depois': float(np.mean(depois)), 'mudou_fora': float(np.mean(fora))}


def main(caminho, inicio, fim):
    q = quadros_novos(caminho, float(inicio), float(fim))
    linhas, colunas = moldura(q)
    q = [x[linhas, colunas] for x in q]
    h, w = q[0].shape[:2]
    costa, pedra = (0, int(h * 0.2), int(w * 0.5), w), (int(h * 0.36), int(h * 0.66), int(w * 0.66), w)
    ceu = np.zeros((h, w), np.uint8)
    ceu[: int(h * 0.24)] = 255
    g = [cinza(x) for x in q]
    d = tremor(g, [costa, pedra])
    firmes = estabilizar(g, d)
    resto = tremor([np.uint8(x) for x in firmes], [costa, pedra])
    iguais = igualar(firmes, ceu)
    limpos, mapas = limpar(iguais)
    cor = tingimento(q)
    saida = cv2.VideoWriter('restaurada.mp4', cv2.VideoWriter_fourcc(*'mp4v'), 11, (w, h))
    for x in limpos:
        saida.write(tingir(x, cor))
    saida.release()
    piscar = lambda xs: float(np.abs(np.diff([x[ceu > 0].mean() for x in xs])).mean())
    print(json.dumps({'quadros': len(q), 'tremor_antes': float(np.hypot(*d.std(0))), 'tremor_depois': float(np.hypot(*resto.std(0))),
                      'piscar_antes': piscar(firmes), 'piscar_depois': piscar(iguais), **prova(limpos)}, indent=1))


if __name__ == '__main__':
    main(*sys.argv[1:4])
