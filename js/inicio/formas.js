import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export const PROJETOS = [
  { id: 'lumiere', fundo: '#ff4f2e', tinta: '#170400' },
  { id: 'armazem', fundo: '#c3ee3c', tinta: '#141c00' },
  { id: 'sidereus', fundo: '#14225c', tinta: '#ffffff' },
  { id: 'espiral', fundo: '#ffb21f', tinta: '#1b0b00' },
  { id: 'cinema', fundo: '#7d1238', tinta: '#ffe9ee' },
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

const bloco = (g, w, h, d, cor, r = 0.12) => { const b = malha(new RoundedBoxGeometry(w, h, d, 8, Math.min(r, w / 2.05, h / 2.05, d / 2.05)), mat(cor)); g.add(b); return b }
const placa = (forma, prof, chanfro) => { const x = new THREE.ExtrudeGeometry(forma, { depth: prof, bevelEnabled: true, bevelSize: chanfro, bevelThickness: chanfro, bevelSegments: 10, curveSegments: 64 }); x.translate(0, 0, -prof / 2); return x }
const torno = pontos => new THREE.LatheGeometry(pontos.map(p => new THREE.Vector2(...p)), 96)
const disco = (r, h, b = 0.1) => { const p = [[0, -h / 2], [r - b, -h / 2]]; for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + i / 10 * Math.PI / 2; p.push([r - b + Math.cos(a) * b, -h / 2 + b + Math.sin(a) * b]) } for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; p.push([r - b + Math.cos(a) * b, h / 2 - b + Math.sin(a) * b]) } p.push([0, h / 2]); return torno(p) }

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
  sidereus(g) {
    g.add(malha(new THREE.SphereGeometry(1.35, 96, 64), mat('#ffb21f')))
    const orbita = (r, grosso, cor) => { const o = malha(new THREE.TorusGeometry(r, grosso, 24, 200), mat(cor)); o.rotation.x = Math.PI / 2; g.add(o) }
    orbita(1.98, 0.055, '#7cc8ff'); orbita(2.5, 0.055, '#bfaeff')
    for (const [r, a, tam, cor] of [[1.98, 1.2, 0.34, '#0c0530'], [2.5, 3.5, 0.3, '#ff94bd'], [2.5, 0.15, 0.24, '#ff4f2e']]) {
      const q = malha(new THREE.SphereGeometry(tam, 64, 48), mat(cor)); q.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); g.add(q)
    }
    g.rotation.set(0.42, 0, -0.3)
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
    const n = [['#ffffff', 1.75, 0.5, -0.9], ['#1d2cf0', 1.45, 0.42, -0.45], ['#ffc93c', 1.2, 0.3, -0.12]]
    n.forEach(([c, r, h, y]) => { const m = malha(disco(r, h, 0.13), mat(c)); m.position.y = y; g.add(m) })
    const d = malha(new THREE.SphereGeometry(1, 96, 64, 0, Math.PI * 2, 0, Math.PI / 2), mat('#f0243a')); d.scale.y = 0.92; d.position.y = 0.02; g.add(d)
    g.rotation.set(0.55, 0.35, 0)
  },
  armazem(g) {
    const ferro = '#1d2cf0', larg = 3.3, fundo = 1.15
    for (const x of [-1, 1]) for (const z of [-1, 1]) { const p = bloco(g, 0.2, 3.7, 0.2, ferro, 0.07); p.position.set(x * larg / 2, 0, z * fundo / 2) }
    ;[-1.55, -0.3, 0.95].forEach(y => { bloco(g, larg + 0.36, 0.16, fundo + 0.3, ferro, 0.07).position.y = y })
    const andares = [
      [[-1.05, 0.85, 0.72, '#ff94bd'], [-0.05, 0.92, 0.95, '#ffffff'], [1.0, 0.9, 0.62, '#5a22d6']],
      [[-0.95, 1.05, 0.88, '#7cc8ff'], [0.2, 0.86, 0.66, '#ff4f2e'], [1.12, 0.7, 0.96, '#ffffff']],
      [[-1.1, 0.72, 0.6, '#ffffff'], [-0.18, 0.86, 0.86, '#ff94bd'], [0.95, 1.05, 0.7, '#7cc8ff']]
    ]
    andares.forEach((caixas, k) => caixas.forEach(([x, w, h, c]) => {
      const sai = c === '#ff4f2e' ? 0.75 : 0
      bloco(g, w, h, 0.95, c, 0.12).position.set(x, -1.47 + k * 1.25 + h / 2, sai)
      const fita = bloco(g, 0.16, h + 0.02, 0.97, '#ffc93c', 0.04); fita.position.set(x, -1.47 + k * 1.25 + h / 2, sai)
    }))
    g.rotation.set(0.3, -0.5, 0)
  },
  cinema(g) {
    const vira = (m, eixo) => { m.rotation[eixo] = Math.PI / 2; return m }
    bloco(g, 2.05, 1.2, 1, '#7cc8ff', 0.2).position.set(0.1, -0.05, 0)
    bloco(g, 1.5, 0.2, 1.06, '#fff1dc', 0.08).position.set(0.1, -0.3, 0)
    for (const [x, y, r, c, m] of [[-0.52, 1.18, 0.62, '#ffc93c', '#1d2cf0'], [0.86, 1.32, 0.78, '#ff94bd', '#fff1dc']]) {
      const d = vira(malha(disco(r, 0.52, 0.12), mat(c)), 'x'); d.position.set(x, y, 0); g.add(d)
      const n = vira(malha(disco(r * 0.46, 0.66, 0.08), mat(m)), 'x'); n.position.set(x, y, 0); g.add(n)
    }
    for (const [x, r, h, c] of [[-1.12, 0.36, 0.5, '#fff1dc'], [-1.5, 0.45, 0.42, '#1d2cf0'], [-1.84, 0.54, 0.26, '#ffc93c']]) { const t = vira(malha(disco(r, h, 0.08), mat(c)), 'z'); t.position.set(x, -0.05, 0); g.add(t) }
    const vidro = malha(new THREE.SphereGeometry(0.4, 48, 32), mat('#1a0a2e', { roughness: 0.08 })); vidro.scale.x = 0.35; vidro.position.set(-1.95, -0.05, 0); g.add(vidro)
    bloco(g, 0.62, 0.34, 0.4, '#ff4f2e', 0.12).position.set(1.35, 0.2, 0.2)
    const base = malha(disco(0.42, 0.26, 0.08), mat('#ff4f2e')); base.position.set(0.1, -0.76, 0); g.add(base)
    for (let i = 0; i < 3; i++) {
      const w = 0.5 + i / 3 * Math.PI * 2, c = new Tubo(t => [0.1 + Math.cos(w) * (0.16 + t * 0.95), -0.85 - t * 1.25, Math.sin(w) * (0.16 + t * 0.95)]), m = mat('#fff1dc')
      g.add(malha(new THREE.TubeGeometry(c, 40, 0.1, 24), m)); cap(g, m, c, 0.1)
    }
    g.rotation.set(0.16, 0.62, 0); g.position.x = 0.28
  },
  corpora(g) {
    const cores = ['#eafff6', '#bfaeff', '#7cc8ff', '#eafff6', '#ffc93c', '#ff94bd', '#bfaeff', '#eafff6', '#7cc8ff']
    const f = new THREE.Shape(); f.moveTo(-1.15, -0.85); f.lineTo(1.15, -0.85); f.lineTo(1.15, 0.6); f.lineTo(-0.1, 0.6); f.lineTo(-0.28, 0.88); f.lineTo(-1.15, 0.88); f.closePath()
    const geo = placa(f, 0.1, 0.07)
    for (let i = 0; i < 9; i++) { const m = malha(geo, mat(i === 4 ? '#ff4f2e' : cores[i])); m.position.set(0, i === 4 ? 0.85 : -0.35, (i - 4) * 0.42); m.rotation.x = -0.1; g.add(m) }
    g.rotation.set(0.4, -0.62, 0)
  },
  defesas(g) {
    const cores = ['#ffc93c', '#ff4f2e', '#ff94bd', '#7cc8ff', '#ffffff', '#bfaeff']
    for (let a = 0; a < 6; a++) for (let i = 0; i < 7; i++) { if (a === 5 && (i < 1 || i > 5)) continue; const q = (i - 3 + (a % 2 ? 0.5 : 0)) * 0.34, b = bloco(g, 1.02, 0.5, 0.62, cores[(a * 3 + i * 2) % 6], 0.13); b.position.set(Math.sin(q) * 3.2, -1.45 + a * 0.55, Math.cos(q) * 3.2 - 3); b.rotation.y = q }
    g.rotation.set(0.36, 0.1, 0)
  }
}

export function forma(id) { const g = new THREE.Group(), f = new THREE.Group(); fazer[id](f); g.add(f); return g }

export function luzes(cena, sombra) {
  const s = new THREE.DirectionalLight('#ffffff', 2.1); s.position.set(-4, 6, 7)
  if (sombra) { s.castShadow = true; s.shadow.mapSize.set(2048, 2048); Object.assign(s.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); s.shadow.radius = 9; s.shadow.blurSamples = 20; s.shadow.bias = -0.0006; s.shadow.normalBias = 0.03 }
  const p = new THREE.DirectionalLight('#ffffff', 0.6); p.position.set(6, -2, 4)
  cena.add(s, p)
}
