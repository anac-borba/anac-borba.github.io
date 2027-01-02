import * as THREE from 'three'
import { PROJETOS } from './dados.js?v=3'

const N = PROJETOS.length
const calmo = matchMedia('(prefers-reduced-motion: reduce)')
const $ = s => document.querySelector(s)

const curvaY = x => Math.sin(x * 0.42 + 0.5) * 0.42
const curvaZ = x => Math.min(x * x * 0.045, 3.2)

const VERT = `
uniform float uX, uVel;
varying vec2 vUv; varying float vX;
void main(){
  vUv = uv;
  vec3 p = position;
  float x = p.x + uX;
  p.x = x;
  p.y += sin(x * .42 + .5) * .42 + sin(x * .9) * uVel * .5;
  p.z += min(x * x * .045, 3.2) - abs(uVel) * cos(x * .5) * .8;
  vX = x;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
}`
const FRAG = `
uniform sampler2D uMapa; uniform vec2 uTam; uniform float uLuz, uVel, uX;
varying vec2 vUv; varying float vX;
float canto(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
void main(){
  vec2 uv = (vUv - .5) * .88; uv.x *= min(1., uTam.x / uTam.y / 1.54); uv += .5;
  uv.x += clamp(uX * .012, -.055, .055);
  float d = uVel * .012;
  vec3 c = vec3(texture2D(uMapa, uv + vec2(d, 0.)).r, texture2D(uMapa, uv).g, texture2D(uMapa, uv - vec2(d, 0.)).b);
  float b = canto((vUv - .5) * uTam, uTam * .5, .13);
  float a = 1. - smoothstep(-fwidth(b), fwidth(b), b);
  gl_FragColor = vec4(c * mix(.5, 1., uLuz), a);
}`

export function faixa() {
  const tela = $('#faixa canvas')
  const r = new THREE.WebGLRenderer({ canvas: tela, antialias: true, alpha: true })
  const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, 0.1, 60)
  cam.position.z = 10
  const carga = new THREE.TextureLoader()
  const cartoes = PROJETOS.map(p => {
    const mapa = carga.load(`/img/capas/${p.id}.webp`); mapa.anisotropy = r.capabilities.getMaxAnisotropy()
    const m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, transparent: true, uniforms: { uX: { value: 0 }, uVel: { value: 0 }, uMapa: { value: mapa }, uTam: { value: new THREE.Vector2() }, uLuz: { value: 0 } } }))
    m.frustumCulled = false; cena.add(m); return m
  })
  let lw = 1, lh = 1, passo = 1, pos = 0, alvo = 0, vel = 0, ativo = -1, ocioso = 0, dentro = false, vivo = false, quadro = 0, antes = 0, arrasto = null

  function medir() {
    const w = innerWidth, h = innerHeight
    r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(w, h, false)
    cam.aspect = w / h; cam.updateProjectionMatrix()
    const alto = 2 * Math.tan(cam.fov * Math.PI / 360) * 10, largo = alto * cam.aspect
    if (w < 700) { lw = largo * 0.8; lh = Math.min(lw * 1.25, alto * 0.5) } else { lh = Math.min(alto * 0.47, largo * 0.8 / 1.54); lw = lh * 1.54 }
    passo = lw + 0.16
    cena.position.y = w < 700 ? 0.3 : 0.32
    cartoes.forEach(m => { m.geometry.dispose(); m.geometry = new THREE.PlaneGeometry(lw, lh, 48, 4); m.material.uniforms.uTam.value.set(lw, lh) })
  }

  function mostrar(i) {
    if (i === ativo) return
    ativo = i; const p = PROJETOS[i]
    $('#faixa .nome').innerHTML = p.nome.split(' ').map(t => `<span class="pal">${[...t].map((c, k) => `<i style="--k:${k}">${c}</i>`).join('')}</span>`).join(' ')
    $('#faixa .nome').setAttribute('aria-label', p.nome)
    $('#faixa .texto').textContent = p.texto
    const a = $('#faixa .ver'); a.textContent = a.dataset.ver + ' ' + p.nome
  }

  function passoQuadro(t) {
    if (!vivo) return
    quadro = requestAnimationFrame(passoQuadro)
    const dt = Math.min((t - antes) / 1000, 0.05); antes = t
    if (!arrasto) {
      ocioso += dt
      if (ocioso > 0.35 && !dentro && ocioso < 3) alvo += (Math.round(alvo / passo) * passo - alvo) * Math.min(1, dt * 5)
      if (ocioso > 3.4 && !dentro && !calmo.matches && !document.body.classList.contains('aberto')) { alvo = (Math.round(alvo / passo) + 1) * passo; ocioso = 0.36 }
    }
    const era = pos
    pos += (alvo - pos) * (1 - Math.exp(-dt * 5))
    vel += ((pos - era) / Math.max(dt, 0.008) * 0.07 - vel) * 0.14
    const v = calmo.matches ? 0 : Math.max(-1.4, Math.min(1.4, vel)), total = passo * N
    let perto = 0, dist = 1e9
    cartoes.forEach((m, i) => {
      let x = ((i * passo - pos) % total + total * 1.5) % total - total / 2
      const u = m.material.uniforms
      u.uX.value = x; u.uVel.value = v
      const d = Math.abs(x) / passo; u.uLuz.value = 1 - Math.min(1, d * 0.9)
      if (d < dist) { dist = d; perto = i }
      m.visible = Math.abs(x) < 12
    })
    mostrar(perto)
    r.render(cena, cam)
  }

  const naTela = (x, y) => new THREE.Vector3(x, y + curvaY(x) + cena.position.y, curvaZ(x)).project(cam)
  function sob(ex, ey) {
    const nx = ex / innerWidth * 2 - 1, ny = 1 - ey / innerHeight * 2
    return cartoes.findIndex(m => { const x = m.material.uniforms.uX.value; if (Math.abs(x) > 9) return false; const a = naTela(x - lw / 2, 0), b = naTela(x + lw / 2, 0), t = naTela(x, lh / 2), e = naTela(x, -lh / 2); return nx > a.x && nx < b.x && ny < t.y && ny > e.y })
  }

  function abrir(i, x, y) {
    const p = PROJETOS[i], d = $('#detalhe')
    d.style.setProperty('--f', p.fundo); d.style.setProperty('--t', p.tinta); d.style.setProperty('--x', x + 'px'); d.style.setProperty('--y', y + 'px')
    d.querySelector('img').src = `/img/capas/${p.id}-forma.webp`
    d.querySelector('h2').textContent = p.nome; d.querySelector('.d-area').textContent = p.area
    d.querySelector('.d-texto').textContent = p.texto; d.querySelector('.d-resultado').textContent = p.resultado; d.querySelector('.d-feito').textContent = p.feito
    d.querySelector('.d-links').replaceChildren(...p.links.map(a => a.cloneNode(true)))
    d.showModal(); requestAnimationFrame(() => d.classList.add('sim')); document.body.classList.add('aberto')
    history.replaceState(null, '', '#' + p.id)
  }

  tela.addEventListener('wheel', e => { e.preventDefault(); alvo += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * 0.006; ocioso = 0 }, { passive: false })
  tela.addEventListener('pointerdown', e => { arrasto = { x: e.clientX, a: alvo, andou: 0 }; tela.setPointerCapture(e.pointerId) })
  tela.addEventListener('pointermove', e => {
    if (arrasto) { const dx = e.clientX - arrasto.x; arrasto.andou = Math.max(arrasto.andou, Math.abs(dx)); alvo = arrasto.a - dx * 0.0115; ocioso = 0 }
    else { const s = sob(e.clientX, e.clientY); dentro = s >= 0; tela.style.cursor = s >= 0 ? 'pointer' : 'grab' }
  })
  tela.addEventListener('pointerleave', () => { dentro = false })
  tela.addEventListener('pointerup', e => {
    const a = arrasto; arrasto = null; ocioso = 0
    if (!a || a.andou > 6) return
    const s = sob(e.clientX, e.clientY); if (s < 0) return
    if (s === ativo) abrir(s, e.clientX, e.clientY)
    else alvo += cartoes[s].material.uniforms.uX.value
  })
  tela.addEventListener('pointercancel', () => { arrasto = null })
  const mudar = n => { alvo = (Math.round(alvo / passo) + n) * passo; ocioso = 0.36 }
  $('#faixa .ant').onclick = () => mudar(-1); $('#faixa .prox').onclick = () => mudar(1)
  $('#faixa .ver').onclick = e => { const b = e.currentTarget.getBoundingClientRect(); abrir(ativo, b.left + b.width / 2, b.top) }
  addEventListener('keydown', e => { if (!vivo || document.body.classList.contains('aberto')) return; if (e.key === 'ArrowRight') mudar(1); if (e.key === 'ArrowLeft') mudar(-1) })
  const d = $('#detalhe')
  const fechar = () => { d.classList.remove('sim'); setTimeout(() => { d.close(); document.body.classList.remove('aberto'); ocioso = 0; history.replaceState(null, '', location.pathname) }, calmo.matches ? 0 : 650) }
  d.querySelector('button').onclick = fechar; d.addEventListener('cancel', e => { e.preventDefault(); fechar() })
  addEventListener('resize', medir); medir()
  const ir = i => { alvo = pos = i * passo; ocioso = 0.36; mostrar(i); if (!document.body.classList.contains('aberto')) abrir(i, innerWidth / 2, innerHeight / 2) }
  return { ir, ligar(v) { if (v === vivo) return; vivo = v; if (v) { antes = performance.now(); medir(); quadro = requestAnimationFrame(passoQuadro) } else cancelAnimationFrame(quadro) } }
}
