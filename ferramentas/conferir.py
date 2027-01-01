"""Confere o portfólio antes de publicar.

Falha se a página em inglês estiver desatualizada, se algum link, imagem ou âncora
do próprio site não existir ou se um link não tiver um texto que se possa ler.

Uso: python3 ferramentas/conferir.py
"""
import pathlib
import sys
from html.parser import HTMLParser
from urllib.parse import unquote, urlparse

import traduzir

RAIZ = traduzir.RAIZ
SITE = 'anac-borba.github.io'
OUTROS_REPOSITORIOS = ('Sidereus', 'armazem-de-dados', 'cinema-em-dados', 'defesas-web', 'Cora', 'Corpora', 'kv-raft', 'Espiral', 'render-farm', 'monitor-de-erros', 'Previs-3D', 'Comparador-de-Continuidade', 'Analisador-de-Fotografia', 'Gerador-de-LUT')


class Pagina(HTMLParser):
    def __init__(self, texto):
        super().__init__()
        self.ids, self.alvos, self.links, self.aberto = set(), [], [], None
        self.feed(texto)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get('id'):
            self.ids.add(a['id'])
        if tag == 'a' and a.get('href'):
            self.aberto = [a['href'], a.get('aria-label') or '']
        if tag == 'img' and self.aberto:
            self.aberto[1] += a.get('alt') or ''
        if tag != 'link' or a.get('rel') not in ('preconnect', 'dns-prefetch'):
            self.alvos += [a[k] for k in ('href', 'src', 'poster') if a.get(k)]
        self.alvos += [p.split()[0] for p in (a.get('srcset') or '').split(',') if p.strip()]

    def handle_data(self, texto):
        if self.aberto:
            self.aberto[1] += texto

    def handle_endtag(self, tag):
        if tag == 'a' and self.aberto:
            self.links.append(tuple(self.aberto))
            self.aberto = None


def arquivo_de(pagina, alvo):
    u = urlparse(alvo)
    if u.scheme in ('mailto', 'data', 'javascript') or (u.netloc and u.netloc != SITE):
        return None, ''
    caminho = unquote(u.path)
    if caminho.strip('/').split('/')[0] in OUTROS_REPOSITORIOS:
        return None, ''
    if not caminho:
        destino = pagina
    elif u.netloc or caminho.startswith('/'):
        destino = RAIZ / caminho.lstrip('/')
    else:
        destino = pagina.parent / caminho
    return (destino / 'index.html' if destino.is_dir() else destino), u.fragment


def main():
    problemas = []
    antes = (RAIZ / 'en' / 'index.html').read_text(encoding='utf-8')
    traduzir.main()
    if antes != (RAIZ / 'en' / 'index.html').read_text(encoding='utf-8'):
        problemas.append('en/index.html estava desatualizada: rode ferramentas/traduzir.py e envie o resultado')
    paginas = {p.resolve(): Pagina(p.read_text(encoding='utf-8')) for p in RAIZ.rglob('*.html')}
    for caminho, pagina in paginas.items():
        nome = caminho.relative_to(RAIZ)
        for alvo in pagina.alvos:
            destino, ancora = arquivo_de(caminho, alvo)
            if destino is None:
                continue
            if not destino.exists():
                problemas.append(f'{nome}: {alvo} não existe')
            elif ancora and destino.resolve() in paginas and ancora not in paginas[destino.resolve()].ids:
                problemas.append(f'{nome}: a âncora {alvo} não existe')
        problemas += [f'{nome}: o link para {href} tem o texto "{texto.strip()}"' for href, texto in pagina.links if len(texto.strip()) < 2]
    if problemas:
        sys.exit('\n'.join(problemas))
    print(f'{len(paginas)} páginas conferidas, {sum(len(p.alvos) for p in paginas.values())} endereços')


if __name__ == '__main__':
    main()
