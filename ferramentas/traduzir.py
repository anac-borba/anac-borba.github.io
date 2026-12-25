"""Gera en/index.html a partir de index.html, trocando cada texto pelo equivalente em inglês.

Uso: python3 ferramentas/traduzir.py
Sempre que mudar um texto em index.html, acrescente a tradução em TEXTOS e rode de novo.
O script falha se algum texto em português ficar sem tradução.
"""
import pathlib, re, sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent

TEXTOS = {
    'Ana Clara Alcântara · Portfólio': 'Ana Clara Alcântara · Portfolio',
    'Estudante de Engenharia de Computação em busca de estágio em desenvolvimento, IA ou TI. Projetos: Cora, Lumière, Render Farm, KV Raft, Espiral, Monitor de Erros e Corpora.':
        'Computer Engineering student looking for an internship in software development, AI or IT. Projects: Cora, Lumière, Render Farm, KV Raft, Espiral, Error Monitor and Corpora.',
    'Engenharia de Computação. Projetos de finanças, cinema, sistemas distribuídos, linguagens de programação e IA, todos com testes e documentação.':
        'Computer Engineering. Projects in finance, film, distributed systems, programming languages and AI, all with tests and documentation.',
    '<span class="o">Engenharia de</span> <span class="f">Computação</span>': '<span class="o">Computer</span> <span class="f">Engineering</span>',
    'Estudo na UFG e trabalho com suporte técnico. Desenvolvo sistemas distribuídos, aplicações em nuvem, ferramentas para cinema e a minha própria linguagem de programação.':
        'I study at UFG, in Brazil, and work in technical support. I build distributed systems, cloud applications, filmmaking tools and my own programming language.',
    '→ Ver o projeto completo': '→ See the full project',
    '→ Conhecer os projetos': '→ See the projects',
    '→ Entrar em contato': '→ Get in touch',
    '01 · Finanças pessoais': '01 · Personal finance',
    'Aplicação que reúne as transações bancárias por meio do Open Finance e as classifica automaticamente por categoria. O acesso às contas é somente de leitura, e a autenticação biométrica (WebAuthn) foi implementada do zero.':
        'Application that gathers bank transactions through Open Finance and sorts them by category automatically. Access to the accounts is read-only, and the biometric authentication (WebAuthn) was implemented from scratch.',
    '118 testes, ponta a ponta e acessibilidade': '118 tests, end-to-end and accessibility',
    '→ Abrir a demonstração': '→ Open the demo',
    '→ Ver no GitHub': '→ View on GitHub',
    'Tela inicial do Cora no computador, com o quanto ainda dá para gastar no mês': 'Cora home screen on desktop, showing how much is left to spend this month',
    '02 · Cinema': '02 · Film',
    '<h2>O projeto <span>Lumière</span>': '<h2>The <span>Lumière</span> project',
    'Quatro ferramentas que acompanham a imagem de um filme, da pré-produção à correção de cor. Elas compartilham o mesmo arquivo de projeto e uma biblioteca de cor validada com o OpenColorIO. Todo o processamento ocorre no navegador, sem envio de arquivos a um servidor.':
        'Four tools that follow the image of a film from pre-production to color grading. They share one project file and a color library validated against OpenColorIO. All processing happens in the browser, without uploading files to a server.',
    '>Analisador de Fotografia<': '>Photography Analyzer<',
    'Mede proporção de tela, composição, paleta e luz de um quadro ou trecho, identifica os cortes e monta o color script do filme.':
        'Measures the aspect ratio, composition, palette and light of a frame or clip, detects the cuts and builds the film’s color script.',
    '→ Abrir<': '→ Open<',
    'Monta a cena em 3D com câmeras e lentes reais, calcula a luz do sol por data, hora e lugar e exporta o storyboard em PDF.':
        'Builds the scene in 3D with real cameras and lenses, computes sunlight by date, time and place, and exports a PDF storyboard.',
    '>Continuidade<': '>Continuity<',
    'Compara dois takes, em imagem ou vídeo, e aponta o que mudou. Em um teste com 300 pares, encontrou 94% das mudanças.':
        'Compares two takes, as images or video, and points out what changed. In a test with 300 pairs, it found 94% of the changes.',
    '>Gerador de LUT<': '>LUT Generator<',
    'Converte imagens em log (ARRI, Sony, RED) e ACES, reproduz as cores de uma referência e exporta .cube, .3dl e CDL.':
        'Converts log footage (ARRI, Sony, RED) and ACES, reproduces the colors of a reference and exports .cube, .3dl and CDL.',
    'Analisador mostrando letterbox 2,39:1, sujeito no terço esquerdo e paleta': 'Analyzer showing a 2.39:1 letterbox, the subject on the left third and the palette',
    'Previs com a vista do set, a pirâmide de visão da câmera e o enquadramento em 2,39:1': 'Previs with the set view, the camera frustum and the 2.39:1 framing',
    'Comparador com dois takes sobrepostos por cortina e três diferenças numeradas': 'Comparator with two takes overlaid by a curtain and three numbered differences',
    'Gerador de LUT comparando antes e depois de um visual teal and orange': 'LUT generator comparing before and after a teal and orange look',
    '03 · Sistemas distribuídos': '03 · Distributed systems',
    'Sistema que divide a renderização de animações do Blender entre vários computadores. Se uma máquina falha, as demais assumem as tarefas pendentes, sem perder nem duplicar quadros.':
        'System that splits Blender animation rendering across several computers. If a machine fails, the others take over its pending tasks, with no lost or duplicated frames.',
    'Painel da render farm com três máquinas e a grade de quadros': 'Render farm dashboard with three machines and the frame grid',
    '04 · Bancos de dados': '04 · Databases',
    'Banco de dados chave-valor replicado em várias máquinas, com o algoritmo de consenso Raft escrito em Go, sem bibliotecas prontas. Se a minoria delas cai, as restantes elegem um novo líder e nenhuma escrita confirmada se perde. A demonstração executa o cluster inteiro no navegador.':
        'Key-value database replicated across several machines, with the Raft consensus algorithm written in Go without a ready-made library. If a minority of them goes down, the rest elect a new leader and no committed write is lost. The demo runs the whole cluster in the browser.',
    'Demonstração do KV Raft com cinco nós, um fora do ar, o novo líder e os logs de cada nó': 'KV Raft demo with five nodes, one offline, the new leader and each node’s log',
    '05 · Linguagens de programação': '05 · Programming languages',
    'Linguagem em português, inspirada no jogo Outer Wilds, com compilador e máquina virtual próprios. Os programas podem rodar em um loop temporal, em que só permanece o que foi guardado com o comando lembrar. O código também é desenhado como uma espiral, e o depurador permite voltar no tempo, passo a passo.':
        'Language with Portuguese keywords, inspired by the game Outer Wilds, with its own compiler and virtual machine. Programs can run inside a time loop, where only what is stored with the lembrar (remember) command remains. The code is also drawn as a spiral, and the debugger can go back in time, step by step.',
    '>Compiladores<': '>Compilers<',
    '>Máquina virtual<': '>Virtual machine<',
    '→ Abrir o playground': '→ Open the playground',
    '→ Ler o artigo': '→ Read the article',
    '→ Extensão para VS Code': '→ VS Code extension',
    'Vídeo de apresentação da Espiral: o código gravado em uma espiral de metal, os seis planetas do programa de exemplo e o playground': 'Espiral presentation video: the code engraved on a metal spiral, the six planets of the example program and the playground',
    '06 · Observabilidade': '06 · Observability',
    '<h2>Monitor <span>de erros</span>': '<h2>Error <span>monitor</span>',
    'Plataforma que captura os erros ocorridos no navegador dos usuários, agrupa os que têm a mesma causa e envia um alerta quando surge uma falha nova ou quando uma antiga volta. Dados pessoais, como e-mail e CPF, são removidos antes do armazenamento. Este portfólio usa a versão sem servidor, publicada na AWS.':
        'Platform that captures errors in users’ browsers, groups those with the same cause and sends an alert when a new failure appears or an old one returns. Personal data, such as e-mail addresses and Brazilian ID numbers, is removed before storage. This portfolio uses the serverless version, deployed to AWS.',
    '>LGPD<': '>Privacy (LGPD)<',
    'Painel do monitor com erros agrupados e detalhe de um erro': 'Monitor dashboard with grouped errors and the detail of one error',
    '08 · Segurança': '08 · Security',
    '<h2>Defesas <span>web</span>': '<h2>Web <span>defenses</span>',
    'Aplicação web sem framework, com dez defesas contra falhas comuns, como injeção de SQL, roubo de sessão e acesso a dados de outra pessoa. Um comando remove uma proteção por vez e verifica se algum teste falha, para que nenhuma delas desapareça sem aviso.':
        'Web application built without a framework, with ten defenses against common flaws such as SQL injection, session theft and access to someone else’s data. One command removes one protection at a time and checks that a test fails, so that none of them can disappear unnoticed.',
    '>Segurança<': '>Security<',
    '>Teste de mutação<': '>Mutation testing<',
    'Saída do comando que retira uma proteção por vez e mostra qual teste percebeu cada uma': 'Output of the command that removes one protection at a time and shows which test noticed each one',
    '07 · Inteligência artificial': '07 · Artificial intelligence',
    'Base de conhecimento com assistente de inteligência artificial para equipes de suporte técnico. A busca combina palavras e significado, explica por que cada guia apareceu e serve de base para o rascunho da resposta. Todos os dados da demonstração são fictícios.':
        'Knowledge base with an artificial intelligence assistant for technical support teams. The search combines words and meaning, explains why each guide came up and provides the basis for the reply draft. All data in the demo is fictional.',
    '>Busca híbrida<': '>Hybrid search<',
    '>Acessibilidade WCAG AA<': '>WCAG AA accessibility<',
    'Tela inicial do Corpora com perguntas de exemplo e busca': 'Corpora home screen with sample questions and search',
    '>Contato<': '>Contact<',
    'Busco estágio em desenvolvimento, inteligência artificial ou tecnologia da informação.': 'I am looking for an internship in software development, artificial intelligence or information technology.',
    '>Currículo<': '>Résumé (PT)<',
    '>Currículo em inglês<': '>Résumé (EN)<',
    'img/previa/portfolio.jpg': 'img/previa/portfolio-en.jpg',
    'content="Ana Clara Alcântara, portfólio de Engenharia de Computação"': 'content="Ana Clara Alcântara, Computer Engineering portfolio"',
    '<meta property="og:locale" content="pt_BR">': '<meta property="og:locale" content="en_US">',
    '"jobTitle": "Estudante de Engenharia de Computação"': '"jobTitle": "Computer Engineering student"',
    'Desenvolvido por Ana Clara Alcântara · 2026': 'Built by Ana Clara Alcântara · 2026',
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
    en = en.replace('href="/projeto-lumiere/"', 'href="/en/projeto-lumiere/"')
    en = en.replace('url(fonts/', 'url(../fonts/')
    en = en.replace('"url": "https://anac-borba.github.io/"', '"url": "https://anac-borba.github.io/en/"')
    en = en.replace('content="https://anac-borba.github.io/"', 'content="https://anac-borba.github.io/en/"')
    en = en.replace('<link rel="canonical" href="https://anac-borba.github.io/">', '<link rel="canonical" href="https://anac-borba.github.io/en/">')
    en = en.replace('<nav aria-label="Idioma"><a class="idioma" href="en/" hreflang="en" lang="en">EN</a></nav>', '<nav aria-label="Language"><a class="idioma" href="../" hreflang="pt-BR" lang="pt-BR">PT</a></nav>')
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
