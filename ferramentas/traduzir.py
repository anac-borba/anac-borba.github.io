"""Gera en/index.html a partir de index.html, trocando cada texto pelo equivalente em inglês.

Uso: python3 ferramentas/traduzir.py
Sempre que mudar um texto em index.html, acrescente a tradução em TEXTOS e rode de novo.
O script falha se algum texto em português ficar sem tradução.
"""
import pathlib, re, sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent

TEXTOS = {
    'Ana Clara Alcântara · Portfólio': 'Ana Clara Alcântara · Portfolio',
    'Estudante de Engenharia de Computação em busca de estágio em desenvolvimento, IA ou TI. Projetos: Cora, Corpora, Render farm, Monitor de erros e Analisador de fotografia.':
        'Computer Engineering student looking for an internship in software development, AI or IT. Projects: Cora, Corpora, Render farm, Error monitor and Photography analyzer.',
    'Engenharia de Computação. Projetos de finanças, IA, sistemas distribuídos e observabilidade, todos com testes e documentação.':
        'Computer Engineering. Projects in finance, AI, distributed systems and observability, all with tests and documentation.',
    '<span class="o">Engenharia de</span> <span class="f">Computação</span>': '<span class="o">Computer</span> <span class="f">Engineering</span>',
    'Estudo na UFG e trabalho com suporte técnico. Nos meus projetos, há sistemas distribuídos, aplicações em nuvem, ferramentas para cinema e uma linguagem de programação própria.':
        'I study at the Federal University of Goiás and work in technical support. My projects include distributed systems, cloud applications, filmmaking tools and a programming language of my own.',
    '→ Ver o projeto completo': '→ See the full project',
    '→ Conhecer os projetos': '→ See the projects',
    '→ Entrar em contato': '→ Get in touch',
    '01 · Finanças pessoais': '01 · Personal finance',
    'Aplicação de finanças pessoais que obtém as transações bancárias por meio do Open Finance e as organiza automaticamente por categoria. Opera somente em modo de leitura e conta com autenticação biométrica (WebAuthn) implementada do zero.':
        'Personal finance application that retrieves bank transactions through Open Finance and organizes them by category automatically. It works in read-only mode and has biometric authentication (WebAuthn) implemented from scratch.',
    '118 testes, ponta a ponta e acessibilidade': '118 tests, end-to-end and accessibility',
    '→ Abrir a demonstração': '→ Open the demo',
    '→ Ver no GitHub': '→ View on GitHub',
    'Tela inicial do Cora no computador, com o quanto ainda dá para gastar no mês': 'Cora home screen on desktop, showing how much is left to spend this month',
    '02 · Cinema': '02 · Film',
    '<h2>O projeto <span>Lumière</span>': '<h2>The <span>Lumière</span> project',
    'Quatro ferramentas que acompanham a imagem de um filme, da pré-produção à cor final, ligadas por um arquivo de projeto e uma biblioteca de cor validada contra o OpenColorIO. Tudo roda no navegador, sem enviar arquivos a um servidor.':
        'Four tools that follow the image of a film from pre-production to the final grade, linked by one project file and a color library validated against OpenColorIO. Everything runs in the browser, without uploading files to a server.',
    '>Analisador de Fotografia<': '>Photography Analyzer<',
    'Mede proporção de tela, composição, paleta e luz em quadros e trechos, acha os cortes e monta o color script do filme.':
        'Measures aspect ratio, composition, palette and light in frames and clips, finds the cuts and builds the film’s color script.',
    '→ Abrir<': '→ Open<',
    'Monta a cena em 3D com câmeras e lentes reais, luz do sol pela hora e lugar, e exporta o storyboard em PDF.':
        'Builds the scene in 3D with real cameras and lenses, sunlight by time and place, and exports a PDF storyboard.',
    '>Continuidade<': '>Continuity<',
    'Compara dois takes, em imagem ou vídeo, e aponta o que mudou. Encontra 94% das mudanças num teste com 300 pares.':
        'Compares two takes, as images or video, and points out what changed. Finds 94% of changes on a 300-pair test.',
    '>Gerador de LUT<': '>LUT Generator<',
    'Converte o log da câmera (ARRI, Sony, RED) e ACES, copia o visual de uma referência e exporta .cube, .3dl e CDL.':
        'Converts camera log (ARRI, Sony, RED) and ACES, copies a reference look and exports .cube, .3dl and CDL.',
    'Analisador mostrando letterbox 2,39:1, sujeito no terço esquerdo e paleta': 'Analyzer showing a 2.39:1 letterbox, the subject on the left third and the palette',
    'Previs com a vista do set, a pirâmide de visão da câmera e o enquadramento em 2,39:1': 'Previs with the set view, the camera frustum and the 2.39:1 framing',
    'Comparador com dois takes sobrepostos por cortina e três diferenças numeradas': 'Comparator with two takes overlaid by a curtain and three numbered differences',
    'Gerador de LUT comparando antes e depois de um visual teal and orange': 'LUT generator comparing before and after a teal and orange look',
    '03 · Sistemas distribuídos': '03 · Distributed systems',
    'Sistema que distribui a renderização de animações do Blender entre diversos computadores. Em caso de falha de uma máquina, as tarefas pendentes são redistribuídas automaticamente, sem perda nem duplicação de quadros.':
        'System that distributes Blender animation rendering across several computers. When a machine fails, its pending tasks are redistributed automatically, with no lost or duplicated frames.',
    'Painel da render farm com três máquinas e a grade de quadros': 'Render farm dashboard with three machines and the frame grid',
    '04 · Consenso distribuído': '04 · Distributed consensus',
    'Banco de dados chave-valor distribuído com o algoritmo de consenso Raft implementado do zero em Go. Os nós elegem um líder, replicam um log e continuam funcionando quando parte do cluster cai, sem perder escritas confirmadas. A demonstração roda o cluster no navegador via WebAssembly.':
        'Distributed key-value database with the Raft consensus algorithm implemented from scratch in Go. Nodes elect a leader, replicate a log and keep working when part of the cluster goes down, without losing committed writes. The demo runs the cluster in the browser through WebAssembly.',
    'Demonstração do KV Raft com cinco nós, um fora do ar, o novo líder e os logs de cada nó': 'KV Raft demo with five nodes, one offline, the new leader and each node’s log',
    '05 · Linguagens de programação': '05 · Programming languages',
    'Linguagem de programação em português, inspirada em Outer Wilds, com compilador para bytecode e máquina virtual próprios. Os programas podem rodar em um loop temporal, em que só sobrevive o que é lembrado, e usar valores quânticos que só se definem quando observados. O código também é desenhado como uma espiral, e um depurador permite voltar no tempo passo a passo.':
        'Programming language in Portuguese, inspired by Outer Wilds, with its own bytecode compiler and virtual machine. Programs can run inside a time loop, where only what is remembered survives, and use quantum values that are only defined when observed. The code is also drawn as a spiral, and a debugger can go back in time step by step.',
    '>Compiladores<': '>Compilers<',
    '>Máquina virtual<': '>Virtual machine<',
    '→ Abrir o playground': '→ Open the playground',
    '→ Ler o artigo': '→ Read the article',
    '→ Extensão para VS Code': '→ VS Code extension',
    'Vídeo de apresentação da Espiral: o código gravado em uma espiral de metal, os seis planetas do programa de exemplo e o playground': 'Espiral presentation video: the code engraved on a metal spiral, the six planets of the example program and the playground',
    '06 · Observabilidade': '06 · Observability',
    '<h2>Monitor <span>de erros</span>': '<h2>Error <span>monitor</span>',
    'Plataforma que captura os erros ocorridos no navegador dos usuários, agrupa ocorrências de mesma causa e emite alertas em caso de falhas novas ou recorrentes. Dados pessoais, como e-mail e CPF, são removidos antes do armazenamento. Há também uma versão sem servidor, publicada na AWS.':
        'Platform that captures errors in users’ browsers, groups occurrences with the same cause and sends alerts for new or recurring failures. Personal data, such as e-mail addresses and Brazilian ID numbers, is removed before storage. There is also a serverless version, deployed to AWS.',
    '>LGPD<': '>Privacy (LGPD)<',
    'Painel do monitor com erros agrupados e detalhe de um erro': 'Monitor dashboard with grouped errors and the detail of one error',
    '08 · Segurança': '08 · Security',
    '<h2>Defesas <span>web</span>': '<h2>Web <span>defenses</span>',
    'Aplicação web pequena, sem framework, com dez defesas contra falhas comuns, como injeção de SQL, roubo de sessão e acesso a dados de outra pessoa. Um comando retira cada proteção do código e confere que algum teste falha, para provar que nenhuma pode sumir sem aviso.':
        'Small web application, built without a framework, with ten defenses against common flaws such as SQL injection, session theft and access to someone else’s data. One command removes each protection from the code and checks that some test fails, to prove that none can disappear unnoticed.',
    '>Segurança<': '>Security<',
    '>Teste de mutação<': '>Mutation testing<',
    'Saída do comando que retira uma proteção por vez e mostra qual teste percebeu cada uma': 'Output of the command that removes one protection at a time and shows which test noticed each one',
    '07 · Inteligência artificial': '07 · Artificial intelligence',
    'Base de conhecimento com assistente de inteligência artificial, inspirada na rotina de uma equipe de suporte técnico. Reúne guias, busca híbrida que explica o resultado, rascunho de resposta e métricas da qualidade da busca. A versão pública usa apenas dados fictícios.':
        'Knowledge base with an artificial intelligence assistant, inspired by the routine of a technical support team. It brings together guides, hybrid search that explains its results, reply drafts and search quality metrics. The public version uses fictional data only.',
    '>Busca híbrida<': '>Hybrid search<',
    '>Acessibilidade WCAG AA<': '>WCAG AA accessibility<',
    'Tela inicial do Corpora com perguntas de exemplo e busca': 'Corpora home screen with sample questions and search',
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
