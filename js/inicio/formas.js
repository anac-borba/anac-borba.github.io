import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export const PROJETOS = [
  { id: 'lumiere', fundo: '#ff4f2e', tinta: '#170400' },
  { id: 'espiral', fundo: '#ffb21f', tinta: '#1b0b00' },
  { id: 'kvraft', fundo: '#bfaeff', tinta: '#0c0530' },
  { id: 'cora', fundo: '#7cc8ff', tinta: '#001a2e' },
  { id: 'renderfarm', fundo: '#1d2cf0', tinta: '#ffffff' },
  { id: 'monitor', fundo: '#ff94bd', tinta: '#2b0012' },
  { id: 'corpora', fundo: '#0b9668', tinta: '#00150d' },
  { id: 'defesas', fundo: '#5a22d6', tinta: '#ffffff' }
]

const mat = (cor, o = {}) => new THREE.MeshPhysicalMaterial({ color: cor, roughness: 0.32, clearcoat: 0.9, clearcoatRoughness: 0.12, ...o })
const malha = (g, m) => { const x = new THREE.Mesh(g, m); x.castShadow = true; x.receiveShadow = true; return x }

class Tubo extends THREE.Curve {
  constructor(f) { super(); this.f = f }
  getPoint(t, v = new THREE.Vector3()) { return v.set(...this.f(t)) }
}

const cap = (g, m, c, r) => { for (const t of [0, 1]) { const e = malha(new THREE.SphereGeometry(r, 32, 24), m); e.position.copy(c.getPoint(t)); g.add(e) } }

const fazer = {
  lumiere(g) {
    const r = new THREE.Shape(); r.absarc(0, 0, 1.32, 0, Math.PI * 2)
    for (let i = 0; i < 5; i++) { const a = Math.PI / 2 + i / 5 * Math.PI * 2, h = new THREE.Path(); h.absarc(Math.cos(a) * 0.79, Math.sin(a) * 0.79, 0.34, 0, Math.PI * 2, true); r.holes.push(h) }
    const geo = new THREE.ExtrudeGeometry(r, { depth: 0.12, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 8, curveSegments: 72 })
    const rolo = new THREE.Group()
    ;[[-0.42, '#5a22d6'], [0.3, '#fff1dc']].forEach(([z, c]) => { const d = malha(geo, mat(c)); d.position.z = z; rolo.add(d) })
    const miolo = malha(new THREE.CylinderGeometry(0.98, 0.98, 0.6, 72), mat('#1d2cf0')); miolo.rotation.x = Math.PI / 2; rolo.add(miolo)
    const eixo = malha(new THREE.SphereGeometry(0.27, 48, 32), mat('#ffc93c')); eixo.position.z = 0.48; rolo.add(eixo)
    rolo.position.set(-0.75, 0.42, 0); g.add(rolo)
    const cores = ['#ffc93c', '#7cc8ff', '#ff94bd', '#fff1dc', '#bfaeff', '#ffc93c', '#7cc8ff', '#ff94bd']
    for (let i = 0; i < 8; i++) {
      const x = -1.55 + i * 0.66, y = -1.22 + Math.sin(i * 0.8) * 0.2, q = malha(new RoundedBoxGeometry(0.62, 0.82, 0.16, 8, 0.075), mat(cores[i]))
      q.position.set(x, y, 0.75); q.rotation.z = Math.cos(i * 0.8) * 0.22; g.add(q)
    }
  },
  espiral(g) {
    const c = new Tubo(t => { const a = t * Math.PI * 5.4, r = 0.22 + t * 1.72; return [Math.cos(a) * r, Math.sin(a) * r, (1 - t) * 0.9] })
    const m = mat('#5a22d6'); g.add(malha(new THREE.TubeGeometry(c, 420, 0.21, 28), m)); cap(g, m, c, 0.21)
    const d = new Tubo(t => { const a = -t * Math.PI * 3.4 + 0.5, r = 0.1 + t * 0.62; return [1.95 + Math.cos(a) * r, 1.15 + Math.sin(a) * r, 0.55 - t * 0.3] })
    const n = mat('#ff4f2e'); g.add(malha(new THREE.TubeGeometry(d, 240, 0.12, 24), n)); cap(g, n, d, 0.12)
  },
  kvraft(g) {
    const liga = mat('#0c0530'), pts = []
    for (let i = 0; i < 5; i++) { const a = Math.PI / 2 + i / 5 * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * 1.55, Math.sin(a) * 1.45, i % 2 ? 0.35 : -0.2)) }
    pts.forEach((p, i) => {
      const caiu = i === 3, r = i === 0 ? 0.78 : 0.56
      if (caiu) p.add(new THREE.Vector3(0.5, -0.45, 0.5))
      const e = malha(new THREE.SphereGeometry(r, 64, 48), mat(i === 0 ? '#1d2cf0' : caiu ? '#ff4f2e' : '#f4efff')); e.position.copy(p); g.add(e)
    })
    for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) if (i !== 3 && j !== 3) g.add(malha(new THREE.TubeGeometry(new THREE.LineCurve3(pts[i], pts[j]), 1, 0.055, 16), liga))
  },
  cora(g) {
    const r = 0.72, h = 0.2, b = 0.07, perfil = [new THREE.Vector2(0, -h / 2), new THREE.Vector2(r * 0.7, -h / 2)]
    for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI; perfil.push(new THREE.Vector2(r - b + Math.cos(a) * b, Math.sin(a) * h / 2)) }
    perfil.push(new THREE.Vector2(r * 0.7, h / 2), new THREE.Vector2(r * 0.66, h / 2 - 0.05), new THREE.Vector2(0, h / 2 - 0.05))
    const geo = new THREE.LatheGeometry(perfil, 72)
    const cores = ['#1d2cf0', '#ffffff', '#1d2cf0', '#ffc93c', '#ffffff', '#1d2cf0', '#ff94bd', '#ffffff', '#1d2cf0', '#ffc93c', '#ffffff']
    ;[[-1.55, 4], [0, 7], [1.55, 11]].forEach(([x, n], k) => { for (let i = 0; i < n; i++) { const m = malha(geo, mat(cores[(i + k * 2) % cores.length], { side: THREE.DoubleSide })); m.position.set(x + Math.sin(i * 2.1 + k) * 0.06, -1.35 + i * 0.215, Math.cos(i * 1.7) * 0.06); g.add(m) } })
    const solta = malha(geo, mat('#ff4f2e', { side: THREE.DoubleSide })); solta.position.set(-1.3, 0.75, 0.4); solta.rotation.set(1.1, 0, 0.5); g.add(solta)
    g.rotation.x = 0.35
  },
  renderfarm(g) {
    const cores = ['#7cc8ff', '#7cc8ff', '#bfaeff', '#ff94bd', '#7cc8ff', '#ffc93c']
    for (let x = 0; x < 5; x++) for (let y = 0; y < 5; y++) {
      const h = 0.35 + ((x * 7 + y * 5) % 6) * 0.28
      const c = malha(new RoundedBoxGeometry(0.62, h, 0.62, 6, 0.1), mat(x === 3 && y === 3 ? '#ff4f2e' : cores[(x * 5 + y * 3) % 6])); c.position.set((x - 2) * 0.72, h / 2 - 0.8, (y - 2) * 0.72); g.add(c)
    }
    g.rotation.set(0.72, 0.72, 0, 'XYZ')
  },
  monitor(g) {
    const pontos = [[-2.5, 0], [-1.35, 0], [-1.0, 0.42], [-0.62, 0], [-0.32, -0.38], [0.18, 1.72], [0.68, -1.32], [1.02, 0], [1.4, 0], [1.72, 0.34], [2.02, 0], [2.7, 0]].map(p => new THREE.Vector3(p[0], p[1], 0))
    const c = new THREE.CatmullRomCurve3(pontos, false, 'centripetal'), m = mat('#1d2cf0')
    g.add(malha(new THREE.TubeGeometry(c, 420, 0.24, 36), m)); cap(g, m, c, 0.24)
    const e = malha(new THREE.SphereGeometry(0.62, 72, 48), mat('#f0243a')); e.position.set(1.42, 1.32, 0.25); g.add(e)
    ;[[-1.7, 1.15, 0.36, '#ffffff'], [-0.75, 1.5, 0.22, '#ffc93c'], [-1.5, -1.1, 0.26, '#ffc93c'], [1.9, -0.95, 0.34, '#ffffff']].forEach(([x, y, r, k]) => { const b = malha(new THREE.SphereGeometry(r, 48, 32), mat(k)); b.position.set(x, y, 0.1); g.add(b) })
  },
  corpora(g) {
    const lupa = new THREE.Group()
    lupa.add(malha(new THREE.TorusGeometry(1.08, 0.23, 36, 128), mat('#ffc93c')))
    const cabo = malha(new THREE.CapsuleGeometry(0.27, 1.15, 16, 40), mat('#ff4f2e')); cabo.position.set(1.5, -1.5, 0); cabo.rotation.z = Math.PI / 4; lupa.add(cabo)
    const achado = malha(new THREE.SphereGeometry(0.62, 72, 48), mat('#ff94bd')); lupa.add(achado)
    lupa.position.set(-0.3, 0.35, 0.5); g.add(lupa)
    ;[[-2.0, 1.45], [-2.1, -0.35], [-1.35, -1.45], [-0.1, -1.6], [1.55, 1.35], [1.9, 0.1], [0.1, 1.95]].forEach(([x, y], i) => { const b = malha(new THREE.SphereGeometry(i % 3 ? 0.32 : 0.4, 48, 32), mat('#eafff6')); b.position.set(x, y, -0.2); g.add(b) })
  },
  defesas(g) {
    const corpo = malha(new RoundedBoxGeometry(2.3, 1.75, 0.95, 12, 0.36), mat('#ffc93c')); corpo.position.y = -0.62; g.add(corpo)
    const c = new Tubo(t => { if (t < 0.22) return [-0.72, 0.05 + t / 0.22 * 0.72, 0]; if (t > 0.78) return [0.72, 0.05 + (1 - t) / 0.22 * 0.72, 0]; const a = Math.PI - (t - 0.22) / 0.56 * Math.PI; return [Math.cos(a) * 0.72, 0.77 + Math.sin(a) * 0.72, 0] })
    g.add(malha(new THREE.TubeGeometry(c, 220, 0.21, 36), mat('#f4efff')))
    const furo = malha(new THREE.SphereGeometry(0.25, 48, 32), mat('#1d2cf0')); furo.position.set(0, -0.45, 0.45); furo.scale.z = 0.5; g.add(furo)
    const risco = malha(new THREE.CapsuleGeometry(0.1, 0.4, 12, 28), mat('#1d2cf0')); risco.position.set(0, -0.82, 0.45); risco.scale.z = 0.6; g.add(risco)
    ;[[-1.75, 1.0, 0.36, '#ff4f2e'], [1.75, 0.8, 0.5, '#ff4f2e'], [1.85, -1.2, 0.27, '#ff94bd'], [-1.8, -1.35, 0.42, '#ff94bd'], [-1.1, 1.75, 0.2, '#7cc8ff']].forEach(([x, y, r, k]) => { const b = malha(new THREE.SphereGeometry(r, 48, 32), mat(k)); b.position.set(x, y, 0.3); g.add(b) })
  }
}

export function forma(id) { const g = new THREE.Group(), f = new THREE.Group(); fazer[id](f); g.add(f); return g }

export function luzes(cena, sombra) {
  const s = new THREE.DirectionalLight('#ffffff', 2.1); s.position.set(-4, 6, 7)
  if (sombra) { s.castShadow = true; s.shadow.mapSize.set(2048, 2048); Object.assign(s.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); s.shadow.radius = 9; s.shadow.blurSamples = 20; s.shadow.bias = -0.0006; s.shadow.normalBias = 0.03 }
  const p = new THREE.DirectionalLight('#ffffff', 0.6); p.position.set(6, -2, 4)
  cena.add(s, p)
}
