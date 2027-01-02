"""Gera os currículos em português e inglês. Uso: python3 ferramentas/curriculo.py (precisa do Playwright)."""

import pathlib
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://anac-borba.github.io/"
GIT = "https://github.com/anac-borba/"

ESTILO = """
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{width:210mm;padding:28px 56.66px 0;font:400 13.05px/19px Inter;color:#1a1b22;letter-spacing:0}
a{color:inherit;text-decoration:none}
h1{font:600 28px/32px 'Inter Display';letter-spacing:.004em}
.cargo{font-weight:600;font-size:12.6px;line-height:18px;color:#36427f;margin-top:6px}
.contato{font-size:11.2px;line-height:16px;color:#4b4d59;margin-top:4px}
h2{font:600 11.4px/15px Inter;letter-spacing:.09em;color:#36427f;text-transform:uppercase;border-bottom:1px solid #d5d7e6;padding-bottom:4px;margin:8px 0 5px}
.linha{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
.linha b,.hab b{font-weight:600}.linha span{font-size:11.2px;color:#4b4d59;white-space:nowrap}
.item+.item{margin-top:3px}li{list-style:none;padding-left:13px;position:relative}
li::before{content:"";position:absolute;left:1px;top:8px;width:3px;height:3px;border-radius:50%;background:#36427f}
.outros{margin-top:4px}.outros b{font-weight:600}
"""

PT = {
    "arquivo": "curriculo-ana-clara-alcantara.pdf", "lang": "pt-BR", "titulo": "Currículo de Ana Clara Alcântara",
    "cargo": "Estudante de Engenharia de Computação · Dados · IA · Desenvolvimento de Software", "lugar": "Goiânia, GO",
    "secoes": ["Resumo", "Experiência", "Projetos", "Código aberto", "Cursos e certificados", "Formação", "Habilidades"],
    "resumo": "Desenvolvo projetos de dados, sistemas distribuídos e aplicações com IA, com testes automatizados, integração contínua e demonstração pública. No suporte técnico da Auvo (SaaS), diagnostico problemas em produção com MySQL e atendo clientes diariamente.",
    "experiencia": ("Estagiária de Suporte Técnico — Auvo Tecnologia", "jul. 2026 – atual", [
        "Atendimento de cerca de 15 chats por dia, com CSAT acima de 90%.",
        "Diagnóstico de problemas em produção com MySQL, incluindo notas fiscais e integrações com ERPs, e abertura de tickets para a engenharia.",
        "Homologação de novas versões do aplicativo antes da publicação."]),
    "projetos": [
        ("Armazém de Dados — Data Warehouse e BI", SITE + "armazem-de-dados/", "SQL, dbt, DuckDB, Dagster, Python", "Reúne quatro projetos e 24 milhões de reclamações reais da Anatel em modelo estrela, com contratos de dados e 198 testes no dbt. A base pública é carregada, modelada e testada em 41 segundos, e as conferências acharam 81% dos erros plantados nela."),
        ("Corpora — Base de Conhecimento com IA para Suporte", SITE + "Corpora/", "React, TypeScript, embeddings", "Busca por palavras (BM25) e por significado (embeddings), com rascunho de resposta e fontes. Com dados fictícios, o guia certo ficou entre os 3 primeiros em 74 de 80 perguntas escritas por outro modelo de IA."),
        ("KV Raft — Banco Chave-Valor Distribuído", SITE + "kv-raft/", "Go, Raft, WebAssembly", "Consenso Raft feito do zero, testado com o Jepsen, com modelo em TLA+ e transações entre grupos. A divisão dos dados em 4 grupos elevou as gravações de 976 para 3.298 por segundo."),
        ("Plataforma de Monitoramento de Erros", GIT + "monitor-de-erros", "Node.js, TypeScript, SQLite, AWS", "SDK e servidor que agrupam erros pelo stack trace, alertam sobre falhas novas e regressões e removem dados pessoais (LGPD). Em uso no meu portfólio, na AWS, com API Gateway, SQS, Lambda e DynamoDB."),
        ("Espiral — Linguagem de Programação", SITE + "Espiral/", "TypeScript, compiladores, WebAssembly", "Parser, compilador para bytecode e máquina virtual próprios, além de compilação direta para WebAssembly, até 160 vezes mais rápida que a VM. Extensão publicada no Marketplace do VS Code."),
    ],
    "outros": ("Outros no portfólio", [("Cora", SITE + "Cora/"), ("Projeto Lumière", SITE + "projeto-lumiere/"), ("Cinema em Dados", SITE + "cinema-em-dados/"), ("Render Farm", SITE + "render-farm/")]),
    "aberto": ("Pull request nº 2382, em revisão", "Documentação das transformações integradas da biblioteca de cor padrão da indústria do cinema."),
    "cursos": [("Oracle", "Agentic AI Foundations Associate (jan. 2027)"),
               ("Neo4j", "Graph Data Science (dez. 2026) e Neo4j &amp; Generative AI (jan. 2027)"),
               ("Google Cloud, AWS e Databricks", "Derive Insights from BigQuery Data, AWS Knowledge: Cloud Essentials e Databricks Fundamentals Accreditation (dez. 2026)"),
               ("MongoDB", "Basics for Students, Relational to Document Model e Schema Design Patterns (dez. 2026)")],
    "formacao": ("Bacharelado em Engenharia de Computação — UFG", "2025 – 2030 (previsão)"),
    "habilidades": [("Programação", "Python, SQL, TypeScript, JavaScript, Go, C, HTML, CSS"), ("Dados", "Modelagem dimensional, dbt, DuckDB, Dagster, Apache Iceberg, Apache Kafka, MySQL, testes de qualidade de dados"),
                    ("Back-end e web", "Node.js, FastAPI, APIs REST, AWS (Lambda, SQS, DynamoDB), React, WebAssembly"),
                    ("Práticas", "Testes automatizados, GitHub Actions, Git, segurança de aplicações, ferramentas de IA generativa")],
    "idiomas": ("Idiomas", "Português (nativo), inglês (", "C2, EF SET 75/100"),
}

EN = {
    "arquivo": "resume-ana-clara-alcantara.pdf", "lang": "en", "titulo": "Ana Clara Alcântara's résumé",
    "cargo": "Computer Engineering Student · Data · AI · Software Development", "lugar": "Goiânia, GO, Brazil",
    "secoes": ["Summary", "Experience", "Projects", "Open source", "Courses and certificates", "Education", "Skills"],
    "resumo": "I build data projects, distributed systems and AI applications, with automated tests, CI and public demos. In technical support at Auvo (SaaS), I diagnose production issues with MySQL and work with customers daily.",
    "experiencia": ("Technical Support Intern — Auvo Tecnologia", "Jul 2026 – Present", [
        "Handle about 15 customer chats a day for a field service SaaS, with CSAT above 90%.",
        "Diagnose production issues with MySQL, including invoicing (NF-e) and ERP integrations, and escalate confirmed bugs to engineering.",
        "Test new mobile app releases before deployment."]),
    "projetos": [
        ("Armazém de Dados — Data Warehouse and BI", SITE + "armazem-de-dados/", "SQL, dbt, DuckDB, Dagster, Python", "Brings four projects and 24 million real telecom complaints into star schemas, with data contracts and 198 dbt tests. The public base is loaded, modelled and tested in 41 seconds, and the checks caught 81% of the errors planted in it."),
        ("Corpora — AI Knowledge Base for Support Teams", SITE + "Corpora/", "React, TypeScript, embeddings", "Keyword (BM25) and semantic (embeddings) search, with reply drafts and sources. On fictional data, the right guide ranked in the top 3 for 74 of 80 questions written by another AI model."),
        ("KV Raft — Distributed Key-Value Database", SITE + "kv-raft/", "Go, Raft, WebAssembly", "Raft consensus built from scratch, tested with Jepsen, with a TLA+ model and cross-group transactions. Sharding into 4 groups raised writes from 976 to 3,298 per second."),
        ("Error Monitoring Platform", GIT + "monitor-de-erros", "Node.js, TypeScript, SQLite, AWS", "SDK and server that group errors by stack trace, alert on new errors and regressions, and strip personal data (LGPD). Live on my portfolio, on AWS, with API Gateway, SQS, Lambda and DynamoDB."),
        ("Espiral — Programming Language", SITE + "Espiral/", "TypeScript, compilers, WebAssembly", "Custom parser, bytecode compiler and virtual machine, plus direct compilation to WebAssembly, up to 160x faster than the VM. Extension published on the VS Code Marketplace."),
    ],
    "outros": ("Also on my portfolio", [("Cora", SITE + "Cora/"), ("The Lumière Project", SITE + "projeto-lumiere/"), ("Cinema in Data", SITE + "cinema-em-dados/"), ("Render Farm", SITE + "render-farm/")]),
    "aberto": ("Pull request #2382, under review", "Documentation of the built-in color transforms of the film industry’s standard color library."),
    "cursos": [("Oracle", "Agentic AI Foundations Associate (Jan 2027)"),
               ("Neo4j", "Graph Data Science (Dec 2026) and Neo4j &amp; Generative AI (Jan 2027)"),
               ("Google Cloud, AWS, and Databricks", "Derive Insights from BigQuery Data, AWS Knowledge: Cloud Essentials, and Databricks Fundamentals Accreditation (Dec 2026)"),
               ("MongoDB", "Basics for Students, Relational to Document Model, and Schema Design Patterns (Dec 2026)")],
    "formacao": ("B.Sc. in Computer Engineering — Federal University of Goiás (UFG)", "2025 – 2030 (expected)"),
    "habilidades": [("Programming", "Python, SQL, TypeScript, JavaScript, Go, C, HTML, CSS"), ("Data", "Dimensional modeling, dbt, DuckDB, Dagster, Apache Iceberg, Apache Kafka, MySQL, data quality testing"),
                    ("Back end and web", "Node.js, FastAPI, REST APIs, AWS (Lambda, SQS, DynamoDB), React, WebAssembly"),
                    ("Practices", "Automated testing, GitHub Actions, Git, application security, generative AI tools")],
    "idiomas": ("Languages", "Portuguese (native), English (", "C2, EF SET 75/100"),
}


def linha(esquerda: str, direita: str, link: str = "") -> str:
    nome = f'<a href="{link}">{esquerda}</a>' if link else esquerda
    return f"<div class=linha><b>{nome}</b><span>{direita}</span></div>"


def pagina(c: dict) -> str:
    s = c["secoes"]
    cargo, quando, feitos = c["experiencia"]
    projetos = "".join(f"<div class=item>{linha(n, t, u)}<ul><li>{d}</li></ul></div>" for n, u, t, d in c["projetos"])
    outros = ", ".join(f'<a href="{u}">{n}</a>' for n, u in c["outros"][1])
    cursos = "".join(f"<p><b>{n}</b>: {x}</p>" for n, x in c["cursos"])
    habilidades = "".join(f"<p><b>{n}</b>: {x}</p>" for n, x in c["habilidades"])
    i = c["idiomas"]
    return f"""<!doctype html><html lang="{c['lang']}"><meta charset=utf-8><title>{c['titulo']}</title><style>{ESTILO}</style>
<h1>Ana Clara Alcântara Borba dos Santos</h1><p class=cargo>{c['cargo']}</p>
<p class=contato>{c['lugar']} · (62) 99673-4503 · <a href="mailto:anaclaraborbaa@gmail.com">anaclaraborbaa@gmail.com</a> · <a href="https://github.com/anac-borba">github.com/anac-borba</a><br><a href="https://www.linkedin.com/in/anaalcantara03/">linkedin.com/in/anaalcantara03</a> · <a href="{SITE}">anac-borba.github.io</a></p>
<h2>{s[0]}</h2><p>{c['resumo']}</p>
<h2>{s[1]}</h2>{linha(cargo, quando)}<ul>{''.join(f'<li>{x}</li>' for x in feitos)}</ul>
<h2>{s[2]}</h2>{projetos}<p class=outros><b>{c['outros'][0]}</b>: {outros}.</p>
<h2>{s[3]}</h2>{linha('OpenColorIO — Academy Software Foundation', c['aberto'][0], 'https://github.com/AcademySoftwareFoundation/OpenColorIO/pull/2382')}<ul><li>{c['aberto'][1]}</li></ul>
<h2>{s[4]}</h2><div class=hab>{cursos}</div>
<h2>{s[5]}</h2>{linha(*c['formacao'])}
<h2>{s[6]}</h2><div class=hab>{habilidades}<p><b>{i[0]}</b>: {i[1]}<a href="https://cert.efset.org/pt/GYD36t">{i[2]}</a>)</p></div>"""


def principal() -> None:
    from playwright.sync_api import sync_playwright

    with sync_playwright() as p:
        navegador = p.chromium.launch(executable_path=sys.argv[1] if len(sys.argv) > 1 else None)
        for c in (PT, EN):
            aba = navegador.new_page()
            aba.set_content(pagina(c))
            aba.evaluate("document.fonts.ready")
            aba.pdf(path=str(RAIZ / c["arquivo"]), prefer_css_page_size=True, print_background=True)
        navegador.close()


if __name__ == "__main__":
    principal()
