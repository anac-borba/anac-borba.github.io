import { PROJETOS } from './dados.js?v=4'

const calmo = matchMedia('(prefers-reduced-motion: reduce)')
const d = document.querySelector('#detalhe')

export function abrir(i, x = innerWidth / 2, y = innerHeight / 2) {
  const p = PROJETOS[i]
  for (const [nome, valor] of [['--f', p.fundo], ['--t', p.tinta], ['--x', x + 'px'], ['--y', y + 'px']]) d.style.setProperty(nome, valor)
  d.querySelector('img').src = `/img/capas/${p.id}-forma.webp`
  d.querySelector('h2').textContent = p.nome
  d.querySelector('.d-area').textContent = p.area
  d.querySelector('.d-texto').textContent = p.texto
  d.querySelector('.d-resultado').textContent = p.resultado
  d.querySelector('.d-feito').textContent = p.feito
  d.querySelector('.d-links').replaceChildren(...p.links.map(a => a.cloneNode(true)))
  if (!d.open) d.showModal()
  requestAnimationFrame(() => d.classList.add('sim'))
  document.body.classList.add('aberto')
  history.replaceState(null, '', '#' + p.id)
}

function fechar() {
  d.classList.remove('sim')
  setTimeout(() => { d.close(); document.body.classList.remove('aberto'); history.replaceState(null, '', location.pathname) }, calmo.matches ? 0 : 650)
}
d.querySelector('button').onclick = fechar
d.addEventListener('cancel', e => { e.preventDefault(); fechar() })
