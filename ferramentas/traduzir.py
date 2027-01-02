"""Gera en/index.html a partir de index.html, trocando cada texto pelo equivalente em inglês.

Uso: python3 ferramentas/traduzir.py
Sempre que mudar um texto em index.html, acrescente a tradução em TEXTOS e rode de novo.
O script falha se algum texto em português ficar sem tradução.
"""
import pathlib, re, sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent

TEXTOS = {
    'Ana Clara Alcântara · Portfólio': 'Ana Clara Alcântara · Portfolio',
    'Projetos de Ana Clara Alcântara em cinema, arquitetura de dados, sistemas distribuídos, linguagens de programação, astronomia e inteligência artificial: Sidereus, Armazém de Dados, Cinema em Dados, Cora, Lumière, Render Farm, KV Raft, Espiral, Monitor de Erros e Corpora.':
        'Projects by Ana Clara Alcântara in film, data architecture, distributed systems, programming languages, astronomy and artificial intelligence: Sidereus, Data Warehouse, Cinema in Data, Cora, Lumière, Render Farm, KV Raft, Espiral, Error Monitor and Corpora.',
    'Engenharia de Computação. Projetos de cinema, dados, finanças, sistemas distribuídos, linguagens de programação e IA, todos com testes e documentação.':
        'Computer Engineering. Projects in film, data, finance, distributed systems, programming languages and AI, all with tests and documentation.',
    'img/previa/portfolio.jpg': 'img/previa/portfolio-en.jpg',
    'content="Ana Clara Alcântara, portfólio de Engenharia de Computação"': 'content="Ana Clara Alcântara, Computer Engineering portfolio"',
    '<meta property="og:locale" content="pt_BR">': '<meta property="og:locale" content="en_US">',
    '"jobTitle": "Estudante de Engenharia de Computação"': '"jobTitle": "Computer Engineering student"',
    '>Cinema<': '>Film<',
    '>Astronomia<': '>Astronomy<',
    'Procura planetas em outras estrelas com os dados da NASA e mostra por que acredita em cada um.': 'Searches for planets around other stars in NASA data and shows why it believes in each one.',
    'Python, processamento de sinais, JavaScript': 'Python, signal processing, JavaScript',
    '>Linguagem de programação<': '>Programming language<',
    '>Banco de dados<': '>Database<',
    '>Arquitetura de dados<': '>Data architecture<',
    '>Armazém de Dados<': '>Data Warehouse<',
    'Junta quatro projetos e 24 milhões de reclamações reais da Anatel num só modelo, com painéis.': 'Brings together four projects and 24 million real telecom complaints in a single model, with dashboards.',
    '>Dados de cinema<': '>Film data<',
    '>Cinema em Dados<': '>Cinema in Data<',
    'Mostra com quem cada diretor mais filmou, em 8.488 filmes do mundo todo.': 'Shows who each director filmed with most, across 8,488 films from around the world.',
    '>Finanças pessoais<': '>Personal finance<',
    '>Sistemas distribuídos<': '>Distributed systems<',
    '>Observabilidade<': '>Observability<',
    '>Inteligência artificial<': '>Artificial intelligence<',
    '>Segurança<': '>Security<',
    '>Monitor de Erros<': '>Error Monitor<',
    '>Defesas Web<': '>Web Defenses<',
    'Quatro ferramentas que acompanham a imagem de um filme, da pré-produção à correção de cor.': 'Four tools that follow the image of a film, from pre-production to color grading.',
    'Uma linguagem em português que roda em um loop temporal, inspirada em Outer Wilds.': 'A language with Portuguese keywords that runs inside a time loop, inspired by Outer Wilds.',
    'Um banco de dados que continua funcionando quando uma máquina cai.': 'A database that keeps working when a machine goes down.',
    'Reúne as transações do banco e organiza tudo por categoria.': 'Gathers bank transactions and sorts everything by category.',
    'Vários computadores renderizam a mesma animação. Se um falha, os outros assumem.': 'Several computers render the same animation. If one fails, the others take over.',
    'Percebe quando um site quebra, agrupa os erros iguais e envia um aviso.': 'Notices when a website breaks, groups identical errors and sends an alert.',
    'Uma busca que entende a pergunta e explica cada resultado.': 'A search that understands the question and explains each result.',
    'Doze defesas contra ataques comuns, testadas uma a uma.': 'Twelve defenses against common attacks, tested one by one.',
    'React, busca híbrida, dados fictícios': 'React, hybrid search, fictional data',
    'TypeScript, teste de mutação': 'TypeScript, mutation testing',
    'Quatro ferramentas no ar e uma biblioteca de cor publicada no npm e no PyPI.': 'Four tools online and a color library published on npm and PyPI.',
    'Achou 81% dos erros plantados em 990 mil linhas reais.': 'Found 81% of the errors planted in 990,000 real rows.',
    'Numa prova às cegas, achou o período certo de 90 entre 100 planetas conhecidos.': 'In a blind test, found the right period of 90 out of 100 known planets.',
    'Em WebAssembly, chega a rodar 160 vezes mais rápido.': 'Compiled to WebAssembly, it runs up to 160 times faster.',
    'De Ingmar Bergman a Greta Gerwig são quatro filmes.': 'Ingmar Bergman to Greta Gerwig takes four films.',
    'Com os dados divididos em 4 grupos, foi de 976 para 3.298 gravações por segundo.': 'With data split into 4 groups, it went from 976 to 3,298 writes per second.',
    'Acerta a categoria de 95 em cada 100 compras de teste.': 'Gets the category right for 95 out of 100 test purchases.',
    'Com dois trabalhando juntos, a animação de teste foi de 14,1 para 7,5 segundos.': 'With two working together, the test animation went from 14.1 to 7.5 seconds.',
    'Está no ar na AWS, vigiando os meus próprios sites.': 'Live on AWS, watching my own websites.',
    'O guia certo fica entre os três primeiros em 74 de 80 perguntas de teste.': 'The right guide ranks in the top three for 74 of 80 test questions.',
    'Sem qualquer uma das 30 proteções, algum teste falha.': 'Remove any of the 30 protections and some test fails.',
    'href="/artigos/">Artigos<': 'href="/en/artigos/">Articles<',
    '>Conhecer as ferramentas<': '>See the tools<',
    '>Abrir<': '>Open<',
    '>Código<': '>Code<',
    '>Artigo<': '>Article<',
    '>Vídeo<': '>Video<',
    'href="curriculo-ana-clara-alcantara.pdf">Currículo<': 'href="resume-ana-clara-alcantara.pdf">Résumé<',
    'aria-label="Forma de ver os projetos"': 'aria-label="How to view the projects"',
    '>Faixa<': '>Ribbon<',
    '>Formas<': '>Shapes<',
    '>Lista<': '>List<',
    'aria-label="Filtrar por área"': 'aria-label="Filter by area"',
    '>Tudo<': '>All<',
    '>Dados<': '>Data<',
    '>Sistemas<': '>Systems<',
    '>IA<': '>AI<',
    'aria-label="Contato"': 'aria-label="Contact"',
    'data-ver="Ver"': 'data-ver="View"',
    '>Anterior<': '>Previous<',
    '>Próximo<': '>Next<',
    '>Fechar<': '>Close<',
}

ACENTOS = re.compile(r'[ãõçáéíóúâêôà]', re.I)

def main():
    html = (RAIZ / 'index.html').read_text(encoding='utf-8')
    en = html.replace('<html lang="pt-BR">', '<html lang="en">')
    en = re.sub(r'<meta name="claude:search"[^>]*>\n?', '', en)
    for pt, ing in TEXTOS.items():
        if pt not in en:
            sys.exit(f'Texto não encontrado em index.html: {pt[:60]}')
        en = en.replace(pt, ing)
    en = re.sub(r'(src|href|poster)="(img/|video/|fonts/|curriculo-|resume-)', r'\1="../\2', en)
    en = re.sub(r'srcset="([^"]+)"', lambda m: 'srcset="' + re.sub(r'(^|, )(img/)', r'\1../\2', m[1]) + '"', en)
    en = re.sub(r'"\.\./video/(?!espiral)(\w+)\.mp4"', r'"../video/\1-en.mp4"', en)
    en = en.replace('href="/projeto-lumiere/"', 'href="/en/projeto-lumiere/"')
    en = en.replace('url(fonts/', 'url(../fonts/')
    en = en.replace('"url": "https://anac-borba.github.io/"', '"url": "https://anac-borba.github.io/en/"')
    en = en.replace('content="https://anac-borba.github.io/"', 'content="https://anac-borba.github.io/en/"')
    en = en.replace('<link rel="canonical" href="https://anac-borba.github.io/">', '<link rel="canonical" href="https://anac-borba.github.io/en/">')
    en = en.replace('<a class="onda" href="en/" hreflang="en" lang="en">EN</a>', '<a class="onda" href="../" hreflang="pt-BR" lang="pt-BR">PT</a>')
    corpo = re.sub(r'<(script|style)[\s\S]*?</\1>', '', en)
    sobras = [t.strip() for t in re.findall(r'>([^<]+)<', corpo) if ACENTOS.search(t) and 'Alcântara' not in t and 'Résumé' not in t]
    sobras += [a for a in re.findall(r'(?:alt|content|aria-label)="([^"]+)"', corpo) if ACENTOS.search(a) and 'Alcântara' not in a]
    if sobras:
        sys.exit('Ficou sem tradução:\n' + '\n'.join(sobras))
    (RAIZ / 'en').mkdir(exist_ok=True)
    (RAIZ / 'en' / 'index.html').write_text(en, encoding='utf-8')
    print('en/index.html gerado')

if __name__ == '__main__':
    main()
