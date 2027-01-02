import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { forma, luzes } from './formas.js?v=4'
import { PROJETOS } from './dados.js?v=4'

const calmo = matchMedia('(prefers-reduced-motion: reduce)')
const liso = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
const mistura = (a, b, t) => a + (b - a) * t
const N = PROJETOS.length
const TAMANHO = { sidereus: 0.7, monitor: 1.05, armazem: 0.84, cinema: 0.82, defesas: 0.7 }
const PRETO = new THREE.Color('#0a0a0a')

export function palco() {
  const raiz = document.querySelector('#palco'), tela = raiz.querySelector('canvas'), lista = raiz.querySelector('.cenas')
  const r = new THREE.WebGLRenderer({ canvas: tela, antialias: true, alpha: true })
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 0.95
  const cena = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, 0.1, 60); cam.position.z = 11
  const pm = new THREE.PMREMGenerator(r); cena.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; cena.environmentIntensity = 0.6; pm.dispose()
  luzes(cena, false)
  const formas = PROJETOS.map(p => { const g = forma(p.id); cena.add(g); return g })
  const blocos = [...lista.querySelectorAll('.bloco')]
  let menu = ''
  const cores = PROJETOS.map(p => new THREE.Color(p.fundo)), cor = new THREE.Color()
  let largo = 1, alto = 1, vivo = false, quadro = 0, p = 0, mx = 0, my = 0, sx = 0, sy = 0

  function medir() {
    r.setPixelRatio(Math.min(devicePixelRatio, 1.75)); r.setSize(innerWidth, innerHeight, false)
    cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix()
    alto = 2 * Math.tan(cam.fov * Math.PI / 360) * 11; largo = alto * cam.aspect
  }

  function passo(t) {
    if (!vivo) return
    quadro = requestAnimationFrame(passo)
    const s = calmo.matches ? 0 : t / 1000
    const cru = Math.min(N + 1, scrollY / (innerHeight * 1.5)), a = Math.floor(cru), alvo = a + liso(0.4, 1, cru - a)
    p += (alvo - p) * (calmo.matches ? 1 : 0.12)
    sx += (mx - sx) * 0.06; sy += (my - sy) * 0.06
    const retrato = largo < alto, base = retrato ? largo / 5.4 : Math.min(alto / 4.7, largo / 8)
    formas.forEach((g, i) => {
      const d = p - (i + 1), inicio = 1 - liso(0, 0.85, p)
      const ang = i / N * Math.PI * 2 + s * 0.16
      const hx = Math.cos(ang) * largo * 0.4, hy = Math.sin(ang) * alto * 0.36, hz = Math.sin(ang * 2 + 1) * 1.6
      const lado = retrato ? 0 : (i % 2 ? -1 : 1) * largo * 0.245, topo = retrato ? alto * 0.2 : 0
      let x, y, z, e
      if (d <= 0) {
        const c = liso(-1, 0, d); x = mistura(lado * 1.6, lado, c); y = mistura(-alto * 1.05, topo, c); z = 0; e = base * mistura(0.6, 1, c)
        if (inicio > 0) { x = mistura(x, hx, inicio); y = mistura(y, hy, inicio); z = hz * inicio; e = mistura(e, base * 0.5, inicio) }
      } else { const c = Math.min(1, d); x = mistura(lado, 0, liso(0, 0.7, c)); y = mistura(topo, 0, c); z = c * c * 15.5; e = base * (1 + c * 0.5) }
      g.visible = inicio > 0.001 || (d > -1 && d < 0.86)
      if (!g.visible) return
      g.position.set(x + sx * 0.25, y - sy * 0.2, z); g.scale.setScalar(e * (TAMANHO[PROJETOS[i].id] ?? 1))
      g.rotation.set(Math.sin(s * 0.5 + i) * 0.16 + sy * 0.25, Math.sin(s * 0.37 + i * 2) * 0.35 + sx * 0.4 + d * 0.9, d * -0.9 + Math.sin(s * 0.3 + i) * 0.08)
    })
    const k = Math.min(N + 1, Math.max(0, p)), i0 = Math.floor(k), f = liso(0.45, 0.8, k - i0)
    const de = i0 === 0 || i0 > N ? PRETO : cores[i0 - 1], para = i0 >= N ? PRETO : cores[i0]
    cor.copy(de).lerp(para, f)
    raiz.style.backgroundColor = '#' + cor.getHexString()
    blocos.forEach((b, i) => { const o = 1 - (p < i + 1 ? liso(0.02, 0.14, i + 1 - p) : liso(0.06, 0.3, p - i - 1)); b.style.opacity = o; b.style.visibility = o < 0.02 ? 'hidden' : 'visible' })
    const perto = Math.round(k), novo = perto === 0 || perto > N ? '#ffffff' : PROJETOS[perto - 1].tinta
    if (novo !== menu) { menu = novo; document.documentElement.style.setProperty('--menu', novo) }
    r.render(cena, cam)
  }
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1 })
  addEventListener('resize', medir); medir()
  const ir = i => { p = i + 1; scrollTo(0, (i + 1) * innerHeight * 1.5) }
  return { ir, ligar(v) { if (v === vivo) return; vivo = v; menu = ''; if (v) { medir(); quadro = requestAnimationFrame(passo) } else cancelAnimationFrame(quadro) } }
}
