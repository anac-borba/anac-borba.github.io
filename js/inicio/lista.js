import { PROJETOS } from './dados.js?v=4'
import { abrir } from './detalhe.js?v=4'

export function lista() {
  const raiz = document.querySelector('#lista'), ul = raiz.querySelector('ul'), botoes = [...raiz.querySelectorAll('[data-grupo]')]
  const itens = PROJETOS.map((p, i) => {
    const li = document.createElement('li'), a = document.createElement('a'), img = new Image(), h = document.createElement('h2'), area = document.createElement('p')
    a.href = '#' + p.id; img.src = `/img/capas/${p.id}.webp`; img.alt = ''; h.textContent = p.nome; area.textContent = p.area
    a.onclick = e => { e.preventDefault(); const b = img.getBoundingClientRect(); abrir(i, b.left + b.width / 2, b.top + b.height / 2) }
    a.append(img, h, area); li.append(a); ul.append(li)
    return li
  })
  botoes.forEach(b => {
    b.onclick = () => {
      botoes.forEach(x => x.setAttribute('aria-pressed', x === b))
      itens.forEach((li, i) => { li.hidden = b.dataset.grupo !== 'tudo' && !PROJETOS[i].grupos.includes(b.dataset.grupo) })
    }
  })
  return { ir: i => abrir(i), ligar() {} }
}
