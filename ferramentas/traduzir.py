"""Gera en/index.html a partir de index.html, trocando cada texto pelo equivalente em inglês.

Uso: python3 ferramentas/traduzir.py
Sempre que mudar um texto em index.html, acrescente a tradução em TEXTOS e rode de novo.
O script falha se algum texto em português ficar sem tradução.
"""
import pathlib, re, sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent

TEXTOS = {
    # cabeçalho e metadados
    'Ana Clara Alcântara · Portfólio': 'Ana Clara Alcântara · Portfolio',
    'Estudante de Engenharia de Computação em busca de estágio em desenvolvimento, IA ou TI. Projetos: Cora, Vellum, Render farm, Monitor de erros e Analisador de fotografia.':
        'Computer Engineering student looking for an internship in software development, AI or IT. Projects: Cora, Vellum, Render farm, Error monitor and Photography analyzer.',
    'Engenharia de Computação. Projetos de finanças, IA, sistemas distribuídos e observabilidade, todos com testes e documentação.':
        'Computer Engineering. Projects in finance, AI, distributed systems and observability, all with tests and documentation.',
    '<span class="o">Engenharia de</span> <span class="f">Computação</span>': '<span class="o">Computer</span> <span class="f">Engineering</span>',
    'Estudante de Engenharia de Computação e estagiária de suporte técnico. Desenvolvo sistemas, ferramentas de inteligência artificial e aplicações voltadas à análise de imagem.':
        'Computer Engineering student and technical support intern. I build systems, artificial intelligence tools and image analysis applications.',
    '→ Conhecer os projetos': '→ See the projects',
    '→ Entrar em contato': '→ Get in touch',
    # Cora
    '01 · Finanças pessoais': '01 · Personal finance',
    'Aplicação de finanças pessoais que obtém as transações bancárias por meio do Open Finance e as organiza automaticamente por categoria. Opera somente em modo de leitura e conta com autenticação biométrica (WebAuthn) implementada do zero.':
        'Personal finance application that retrieves bank transactions through Open Finance and organizes them by category automatically. It works in read-only mode and has biometric authentication (WebAuthn) implemented from scratch.',
    '60 testes e teste de ponta a ponta': '60 tests and an end-to-end test',
    '→ Abrir a demonstração': '→ Open the demo',
    '→ Ver no GitHub': '→ View on GitHub',
    'Tela inicial do Cora no computador, com o quanto ainda dá para gastar no mês': 'Cora home screen on desktop, showing how much is left to spend this month',
    # Cinema
    '02 · Cinema': '02 · Film',
    '<h2>O projeto <span>Lumière</span>': '<h2>The <span>Lumière</span> project',
    'Quatro ferramentas que acompanham a imagem de um filme, do estudo de referências à correção de cor. Todas funcionam no navegador, sem enviar arquivos a um servidor.':
        'Four tools that follow the image of a film, from reference study to color grading. All of them run in the browser, without uploading files to a server.',
    '>Analisador de Fotografia<': '>Photography Analyzer<',
    'Mede proporção de tela, composição, paleta e direção da luz em quadros e trechos de filmes.': 'Measures aspect ratio, composition, palette and light direction in film frames and clips.',
    '→ Abrir<': '→ Open<',
    'Monta a cena em 3D e mostra o enquadramento exato de uma lente e de um sensor reais.': 'Builds the scene in 3D and shows the exact framing of a real lens and sensor.',
    '>Continuidade<': '>Continuity<',
    'Compara dois takes do mesmo plano e aponta objetos, figurino, luz e câmera que mudaram.': 'Compares two takes of the same shot and points out props, wardrobe, light and camera changes.',
    '>Gerador de LUT<': '>LUT Generator<',
    'Copia o visual de uma imagem de referência e gera uma LUT para DaVinci Resolve e Premiere.': 'Copies the look of a reference image and generates a LUT for DaVinci Resolve and Premiere.',
    'Analisador mostrando letterbox 2,39:1, sujeito no terço esquerdo e paleta': 'Analyzer showing a 2.39:1 letterbox, the subject on the left third and the palette',
    'Previs com a vista do set, a pirâmide de visão da câmera e o enquadramento em 2,39:1': 'Previs with the set view, the camera frustum and the 2.39:1 framing',
    'Comparador com dois takes sobrepostos por cortina e três diferenças numeradas': 'Comparator with two takes overlaid by a curtain and three numbered differences',
    'Gerador de LUT comparando antes e depois de um visual teal and orange': 'LUT generator comparing before and after a teal and orange look',
    # Render farm
    '03 · Sistemas distribuídos': '03 · Distributed systems',
    'Sistema que distribui a renderização de animações do Blender entre diversos computadores. Em caso de falha de uma máquina, as tarefas pendentes são redistribuídas automaticamente, sem perda nem duplicação de quadros.':
        'System that distributes Blender animation rendering across several computers. When a machine fails, its pending tasks are redistributed automatically, with no lost or duplicated frames.',
    'Painel da render farm com três máquinas e a grade de quadros': 'Render farm dashboard with three machines and the frame grid',
    # KV Raft
    '04 · Consenso distribuído': '04 · Distributed consensus',
    'Banco de dados chave-valor distribuído com o algoritmo de consenso Raft implementado do zero em Go. Os nós elegem um líder, replicam um log e continuam funcionando quando parte do cluster cai, sem perder escritas confirmadas. A demonstração roda o cluster no navegador via WebAssembly.':
        'Distributed key-value database with the Raft consensus algorithm implemented from scratch in Go. Nodes elect a leader, replicate a log and keep working when part of the cluster goes down, without losing committed writes. The demo runs the cluster in the browser through WebAssembly.',
    'Demonstração do KV Raft com cinco nós, um fora do ar, o novo líder e os logs de cada nó': 'KV Raft demo with five nodes, one offline, the new leader and each node’s log',
    # Espiral
    '05 · Linguagens de programação': '05 · Programming languages',
    'Linguagem de programação em português, inspirada em Outer Wilds, com compilador para bytecode e máquina virtual próprios. Os programas podem rodar em um loop temporal, em que só sobrevive o que é lembrado, e usar valores quânticos que só se definem quando observados. O código também é desenhado como uma espiral, e um depurador permite voltar no tempo passo a passo.':
        'Programming language in Portuguese, inspired by Outer Wilds, with its own bytecode compiler and virtual machine. Programs can run inside a time loop, where only what is remembered survives, and use quantum values that are only defined when observed. The code is also drawn as a spiral, and a debugger can go back in time step by step.',
    '>Compiladores<': '>Compilers<',
    '>Máquina virtual<': '>Virtual machine<',
    '→ Abrir o playground': '→ Open the playground',
    '→ Ler o artigo': '→ Read the article (in Portuguese)',
    '→ Extensão para VS Code': '→ VS Code extension',
    'Vídeo de apresentação da Espiral: o código gravado em uma espiral de metal, os seis planetas do programa de exemplo e o playground': 'Espiral presentation video: the code engraved on a metal spiral, the six planets of the example program and the playground',
    # Monitor
    '06 · Observabilidade': '06 · Observability',
    '<h2>Monitor <span>de erros</span>': '<h2>Error <span>monitor</span>',
    'Plataforma que captura os erros ocorridos no navegador dos usuários, agrupa ocorrências de mesma causa e emite alertas em caso de falhas novas ou recorrentes. Dados pessoais, como e-mail e CPF, são removidos antes do armazenamento.':
        'Platform that captures errors in users’ browsers, groups occurrences with the same cause and sends alerts for new or recurring failures. Personal data, such as e-mail addresses and Brazilian ID numbers, is removed before storage.',
    '>LGPD<': '>Privacy (LGPD)<',
    'Painel do monitor com erros agrupados e detalhe de um erro': 'Monitor dashboard with grouped errors and the detail of one error',
    # Vellum
    '07 · Inteligência artificial': '07 · Artificial intelligence',
    'Base de conhecimento com assistente de inteligência artificial, inspirada na rotina de uma equipe de suporte técnico. Reúne guias, busca híbrida que explica o resultado, rascunho de resposta e métricas da qualidade da busca. A versão pública usa apenas dados fictícios.':
        'Knowledge base with an artificial intelligence assistant, inspired by the routine of a technical support team. It brings together guides, hybrid search that explains its results, reply drafts and search quality metrics. The public version uses fictional data only.',
    '>Busca híbrida<': '>Hybrid search<',
    '>Acessibilidade WCAG AA<': '>WCAG AA accessibility<',
    'Tela inicial do Vellum com perguntas de exemplo e busca': 'Vellum home screen with sample questions and search',
    # Contato
    '>Contato<': '>Contact<',
    'Busco oportunidades de estágio em desenvolvimento, inteligência artificial ou tecnologia da informação.': 'I am looking for internship opportunities in software development, artificial intelligence or information technology.',
    '>Currículo<': '>Résumé (PT)<',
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
    # caminhos relativos passam a apontar um nível acima
    en = re.sub(r'(src|href|poster)="(img/|video/|fonts/|curriculo-|resume-)', r'\1="../\2', en)
    en = en.replace('url(fonts/', 'url(../fonts/')
    en = en.replace('"url": "https://anac-borba.github.io/"', '"url": "https://anac-borba.github.io/en/"')
    en = en.replace('content="https://anac-borba.github.io/"', 'content="https://anac-borba.github.io/en/"')
    en = en.replace('<link rel="canonical" href="https://anac-borba.github.io/">', '<link rel="canonical" href="https://anac-borba.github.io/en/">')
    en = en.replace('<a class="idioma" href="en/" hreflang="en" lang="en">EN</a>', '<a class="idioma" href="../" hreflang="pt-BR" lang="pt-BR">PT</a>')
    # confere se sobrou texto visível em português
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
