# anac-borba.github.io

[![Conferir](https://github.com/anac-borba/anac-borba.github.io/actions/workflows/conferir.yml/badge.svg)](https://github.com/anac-borba/anac-borba.github.io/actions/workflows/conferir.yml)

Portfólio de Ana Clara Alcântara, em [português](https://anac-borba.github.io/) e [inglês](https://anac-borba.github.io/en/). Site estático (HTML, CSS e Three.js), publicado pelo GitHub Pages.

## Projetos apresentados

- [Cora](https://github.com/anac-borba/Cora), finanças pessoais com Open Finance
- [Projeto Lumière](https://anac-borba.github.io/projeto-lumiere/), quatro ferramentas de cinema: [Previs 3D](https://github.com/anac-borba/Previs-3D), [Continuidade](https://github.com/anac-borba/Comparador-de-Continuidade), [Analisador de fotografia](https://github.com/anac-borba/Analisador-de-Fotografia) e [Gerador de LUT](https://github.com/anac-borba/Gerador-de-LUT)
- [Render farm](https://github.com/anac-borba/render-farm), renderização distribuída do Blender
- [KV Raft](https://github.com/anac-borba/kv-raft), banco distribuído com Raft em Go
- [Espiral](https://github.com/anac-borba/Espiral), linguagem de programação em português
- [Monitor de erros](https://github.com/anac-borba/monitor-de-erros), captura de erros em sites
- [Corpora](https://github.com/anac-borba/Corpora), base de conhecimento com busca híbrida
- [Sidereus](https://anac-borba.github.io/Sidereus/), busca de planetas em outras estrelas com os dados abertos do TESS
- [Defesas web](https://github.com/anac-borba/defesas-web), dez defesas de um app web com a prova de cada uma

## Como mexer

A página em inglês é gerada a partir da portuguesa. Mudou um texto em `index.html`? Acrescente a tradução em `ferramentas/traduzir.py` e rode:

```bash
python3 ferramentas/traduzir.py
python3 ferramentas/conferir.py
```

O segundo comando também roda a cada push: ele falha se a versão em inglês estiver atrasada, se algum link, imagem ou âncora do site não existir ou se um link ficar sem texto.
