import { PROJETOS } from './dados.js?v=3'
import { faixa } from './faixa.js?v=3'
import { palco } from './palco.js?v=3'

const $ = s => document.querySelector(s), raiz = document.documentElement
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches
const guardar = (c, v) => { try { return v === undefined ? c.getItem('portfolio') : c.setItem('portfolio', v) } catch { return null } }

document.querySelectorAll('[data-onda]').forEach(a => {
  const t = a.textContent
  a.setAttribute('aria-label', t)
  a.innerHTML = [...t].map((c, k) => `<i aria-hidden="true" style="--k:${k}">${c}</i>`).join('')
})

let um, dois
function mostrar() {
  const pedido = location.hash.slice(1), projeto = PROJETOS.findIndex(p => p.id === pedido), versao = pedido === 'formas' || pedido === 'faixa' ? pedido : guardar(localStorage) || 'faixa', formas = versao === 'formas'
  guardar(localStorage, versao)
  $('#faixa').hidden = formas
  $('#palco').hidden = !formas
  $('#b-faixa').setAttribute('aria-pressed', !formas)
  $('#b-formas').setAttribute('aria-pressed', formas)
  raiz.style.setProperty('--menu', '#fff')
  if (formas) { scrollTo(0, 0); dois ??= palco(); um?.ligar(false); dois.ligar(true) } else { um ??= faixa(); dois?.ligar(false); um.ligar(true) }
  if (projeto >= 0) (formas ? dois : um).ir(projeto)
}

function entrar() {
  const caixa = $('#entrada div')
  const figuras = PROJETOS.map(p => { const i = new Image(); i.alt = ''; i.src = `/img/capas/${p.id}-forma.webp`; caixa.append(i); return i })
  return Promise.race([Promise.all(figuras.map(i => i.decode().catch(() => {}))), new Promise(r => setTimeout(r, 4000))]).then(() => {
    let n = 0
    const gira = () => {
      figuras.forEach((f, k) => f.classList.toggle('v', k === n % figuras.length))
      if (++n > 11 || calmo) $('#entrada').classList.add('fora')
      else setTimeout(gira, 175)
    }
    gira()
  })
}

try {
  if (!document.createElement('canvas').getContext('webgl2')) throw new Error('WebGL indisponível')
  raiz.classList.add('tresd')
  mostrar()
  $('#b-faixa').onclick = () => { location.hash = 'faixa' }
  $('#b-formas').onclick = () => { location.hash = 'formas' }
  addEventListener('hashchange', mostrar)
  window.inicioPronto = true
  if (guardar(sessionStorage) || PROJETOS.some(p => p.id === location.hash.slice(1))) raiz.classList.remove('carrega')
  else { guardar(sessionStorage, 'visto'); entrar() }
} catch {
  raiz.classList.remove('tresd', 'carrega')
  $('#faixa').hidden = true
  $('#palco').hidden = false
}
