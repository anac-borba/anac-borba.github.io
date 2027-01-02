"""Gera a página que reúne os artigos, em português e em inglês, a partir do título e do resumo de cada um.

Uso: python3 ferramentas/artigos.py
"""
import pathlib
import re

RAIZ = pathlib.Path(__file__).resolve().parent.parent
ORDEM = ['armazem', 'sidereus', 'carruagem-fantasma', 'espiral', 'kv-raft']
IDIOMAS = {
    '': {'titulo': 'Artigos', 'lead': 'Como cada projeto foi feito, o que deu errado no caminho e o que eu aprendi.', 'rodape': 'Voltar ao portfólio', 'casa': '/'},
    'en/': {'titulo': 'Articles', 'lead': 'How each project was built, what went wrong along the way and what I learned.', 'rodape': 'Back to portfolio', 'casa': '/en/'},
}


def gerar(pasta, t):
    base = (RAIZ / pasta / 'artigos/armazem/index.html').read_text(encoding='utf-8')
    base = base.replace('artigos/armazem/"', 'artigos/"').replace('previa/armazem.jpg', 'previa/portfolio-en.jpg' if pasta else 'previa/portfolio.jpg')
    itens = ''
    for a in ORDEM:
        h = (RAIZ / pasta / f'artigos/{a}/index.html').read_text(encoding='utf-8')
        resumo = re.search(r'<meta name="description" content="([^"]*)"', h)[1]
        quando, tempo = re.findall(r'<span>(.*?)</span>', re.search(r'<div class="meta".*?</div>', h)[0])
        itens += f'<li class="s"><a href="/{pasta}artigos/{a}/"><strong>{re.search("<h1>(.*?)</h1>", h)[1]}</strong></a>{resumo}<small>{quando} · {tempo}</small></li>\n'
    s = re.sub(r'<main>[\s\S]*</main>', lambda _: f'<main class="lista">\n<div class="abre"><h1>{t["titulo"]}</h1><p class="lead" style="--i:1">{t["lead"]}</p></div>\n<article class="artigo"><ul>\n{itens}</ul></article>\n</main>', base)
    s = re.sub(r'<canvas id="po".*?</canvas>\n', '', s)
    s = re.sub(r'<footer class="fecho">[\s\S]*?</footer>', f'<footer class="fecho"><a class="voltar s" href="{t["casa"]}">{t["rodape"]}</a></footer>', s)
    s = re.sub(r'<title>.*?</title>', f'<title>{t["titulo"]} · Ana Clara Alcântara</title>', s)
    for campo, valor in (('name="description"', t['lead']), ('property="og:description"', t['lead']), ('property="og:title"', t['titulo'])):
        s = re.sub(f'(<meta {campo} content=")[^"]*', lambda m, v=valor: m[1] + v, s)
    (RAIZ / pasta / 'artigos/index.html').write_text(s, encoding='utf-8')


if __name__ == '__main__':
    for pasta, t in IDIOMAS.items():
        gerar(pasta, t)
    print('páginas de artigos geradas')
