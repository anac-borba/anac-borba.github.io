(() => {
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const entrar = () => {
  const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('v'); obs.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .05 });
  document.querySelectorAll('.s').forEach((e) => obs.observe(e));
  const ind = document.querySelector('.indice'); if (!ind) return;
  const links = [...ind.querySelectorAll('a')], alvos = links.map((a) => document.getElementById(a.hash.slice(1)));
  const art = document.querySelector('.artigo'), fecho = document.querySelector('.fecho');
  const marcar = () => {
    let k = -1; alvos.forEach((h, i) => { if (h.getBoundingClientRect().top < innerHeight * .45) k = i; });
    links.forEach((a, i) => { a.classList.toggle('on', i === k); if (i === k) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
    ind.classList.toggle('ver', art.getBoundingClientRect().top < innerHeight * .3 && fecho.getBoundingClientRect().top > innerHeight * .75);
  };
  addEventListener('scroll', marcar, { passive: true }); marcar();
};
entrar();

const raiz = document.documentElement, claro = () => raiz.dataset.modo === 'claro', aoTrocar = [];
const aplicar = () => {
  document.querySelector('meta[name=theme-color]').content = claro() ? '#ffffff' : '#000000';
  document.querySelectorAll('video[data-modos]').forEach((v) => {
    const pasta = v.getAttribute('src').replace(/[^/]*$/, ''), novo = pasta + (claro() ? 'demo-claro.mp4' : 'demo.mp4');
    if (v.getAttribute('src') === novo) return;
    const t = v.currentTime; v.poster = pasta + (claro() ? 'demo-claro-capa.jpg' : 'demo-capa.jpg'); v.src = novo;
    v.addEventListener('loadedmetadata', () => { v.currentTime = Math.min(t, v.duration || 0); v.play().catch(() => {}); }, { once: true });
  });
  document.querySelectorAll('img[data-modos]').forEach((i) => { i.src = i.getAttribute('src').replace(/(-claro)?\.jpg$/, claro() ? '-claro.jpg' : '.jpg'); });
  aoTrocar.forEach((f) => f());
};
document.querySelector('.modo').addEventListener('click', () => {
  if (claro()) delete raiz.dataset.modo; else raiz.dataset.modo = 'claro';
  try { localStorage.setItem('modo', claro() ? 'claro' : 'escuro'); } catch { /* sem armazenamento */ }
  aplicar();
});
if (claro()) aplicar();

const tela = document.getElementById('po'), gl = tela && tela.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
if (!tela) return;
let semente = 11; const rnd = () => (semente = (semente * 16807) % 2147483647) / 2147483647, gs = () => (rnd() + rnd() + rnd() + rnd() - 2);
const LARGO = tela.dataset.forma === 'projetor' ? 1.9 : 1;
const G = [], grao = (x, y, r, a, o, c) => G.push(x, y, r, a, o, c, rnd(), rnd(), rnd());
if (tela.dataset.forma === 'espiral') {
  const T = [[-0.739,0.256,-0.733,0.255,-0.728,0.253,-0.722,0.252,-0.716,0.249,-0.711,0.246,-0.705,0.243,-0.7,0.238,-0.695,0.233,-0.691,0.228,-0.687,0.222,-0.683,0.215,-0.68,0.208,-0.677,0.201,-0.675,0.193,-0.674,0.184,-0.673,0.176,-0.673,0.167,-0.674,0.158,-0.676,0.149,-0.679,0.14,-0.682,0.131,-0.686,0.122,-0.691,0.114,-0.697,0.105,-0.704,0.098,-0.712,0.09,-0.719,0.084,-0.728,0.078,-0.737,0.072,-0.748,0.067,-0.758,0.063,-0.77,0.06,-0.782,0.057,-0.794,0.056,-0.806,0.056,-0.819,0.056,-0.832,0.058,-0.844,0.061,-0.857,0.065,-0.869,0.07,-0.882,0.076,-0.894,0.083,-0.905,0.092,-0.916,0.101,-0.926,0.112,-0.935,0.123,-0.944,0.135,-0.951,0.148,-0.958,0.162,-0.963,0.177,-0.968,0.192,-0.971,0.208,-0.973,0.224,-0.973,0.241,-0.972,0.257,-0.97,0.274,-0.966,0.29,-0.961,0.307,-0.954,0.323,-0.946,0.339,-0.937,0.354,-0.927,0.369,-0.915,0.383,-0.902,0.396,-0.887,0.408,-0.872,0.419,-0.855,0.429,-0.838,0.437,-0.82,0.445,-0.801,0.45,-0.781,0.454,-0.766,0.456,-0.745,0.458,-0.725,0.457,-0.704,0.456,-0.683,0.452,-0.663,0.446,-0.642,0.439,-0.623,0.43,-0.603,0.42,-0.585,0.408,-0.585,0.408],[-0.682,0.343,-0.745,0.246],[-0.491,0.527,-0.485,0.528,-0.48,0.531,-0.474,0.533,-0.468,0.537,-0.462,0.541,-0.457,0.546,-0.452,0.551,-0.447,0.558,-0.444,0.565,-0.44,0.572,-0.437,0.58,-0.435,0.589,-0.434,0.597,-0.433,0.606,-0.433,0.612,-0.434,0.622,-0.435,0.632,-0.438,0.641,-0.442,0.651,-0.446,0.661,-0.452,0.67,-0.458,0.679,-0.465,0.688,-0.474,0.696,-0.483,0.704,-0.493,0.711,-0.504,0.717,-0.515,0.723,-0.527,0.727,-0.54,0.731,-0.553,0.733,-0.567,0.734,-0.581,0.734,-0.595,0.734,-0.61,0.731,-0.624,0.728,-0.639,0.723,-0.653,0.717,-0.66,0.713,-0.674,0.704,-0.687,0.695,-0.699,0.684,-0.711,0.673,-0.722,0.66,-0.732,0.646,-0.741,0.631,-0.748,0.615,-0.755,0.598,-0.759,0.581,-0.763,0.562,-0.765,0.544,-0.766,0.525,-0.765,0.506,-0.763,0.486,-0.758,0.467,-0.752,0.448,-0.745,0.429,-0.736,0.41,-0.725,0.392,-0.712,0.375,-0.699,0.359,-0.683,0.344,-0.674,0.336,-0.656,0.322,-0.637,0.31,-0.617,0.3,-0.596,0.29,-0.574,0.283,-0.552,0.277,-0.528,0.273,-0.504,0.271,-0.48,0.272,-0.455,0.273,-0.431,0.278,-0.407,0.284,-0.383,0.292,-0.359,0.302,-0.336,0.314,-0.314,0.328,-0.293,0.344,-0.273,0.362,-0.255,0.382,-0.238,0.403,-0.222,0.426,-0.209,0.45,-0.197,0.476,-0.191,0.491,-0.183,0.518,-0.176,0.546,-0.172,0.575,-0.17,0.604,-0.171,0.633,-0.174,0.663,-0.179,0.693,-0.187,0.722,-0.198,0.751,-0.211,0.779,-0.226,0.807,-0.243,0.833,-0.263,0.858,-0.285,0.881,-0.308,0.903,-0.334,0.923,-0.362,0.941,-0.391,0.957,-0.421,0.97,-0.453,0.982,-0.486,0.99,-0.52,0.996,-0.554,0.999,-0.574,1.0,-0.608,0.999,-0.644,0.995,-0.678,0.988,-0.713,0.978,-0.747,0.966,-0.78,0.95,-0.811,0.933,-0.842,0.912,-0.856,0.901],[-0.387,0.426,-0.49,0.526],[0.127,-0.0,0.133,0.004,0.14,0.008,0.147,0.011,0.155,0.013,0.163,0.015,0.171,0.016,0.18,0.016,0.189,0.014,0.199,0.012,0.208,0.01,0.217,0.006,0.227,0.001,0.236,-0.005,0.245,-0.012,0.253,-0.02,0.26,-0.029,0.267,-0.039,0.274,-0.049,0.279,-0.061,0.284,-0.073,0.287,-0.086,0.289,-0.1,0.291,-0.114,0.291,-0.128,0.29,-0.136,0.288,-0.15,0.285,-0.165,0.28,-0.18,0.274,-0.195,0.267,-0.209,0.258,-0.223,0.248,-0.237,0.236,-0.25,0.223,-0.262,0.209,-0.273,0.194,-0.283,0.178,-0.292,0.16,-0.3,0.142,-0.306,0.123,-0.31,0.103,-0.314,0.083,-0.315,0.062,-0.315,0.041,-0.313,0.02,-0.31,-0.001,-0.304,-0.022,-0.297,-0.042,-0.288,-0.062,-0.277,-0.081,-0.264,-0.1,-0.249,-0.117,-0.233,-0.133,-0.215,-0.148,-0.196,-0.161,-0.175,-0.173,-0.153,-0.183,-0.129,-0.191,-0.105,-0.197,-0.079,-0.202,-0.053,-0.204,-0.026,-0.203,0.001,-0.201,0.029,-0.196,0.056,-0.189,0.083,-0.182,0.106,-0.17,0.133,-0.157,0.159,-0.141,0.184,-0.123,0.208,-0.103,0.23,-0.08,0.251,-0.056,0.271,-0.03,0.288,-0.003,0.304,0.027,0.317,0.057,0.329,0.089,0.337,0.121,0.343,0.154,0.347,0.188,0.348,0.222,0.346,0.256,0.341,0.29,0.334,0.324,0.323,0.357,0.31,0.389,0.294,0.42,0.275,0.45,0.254,0.478,0.23,0.504,0.204,0.528,0.175,0.55,0.144,0.57,0.111,0.587,0.077,0.602,0.041,0.613,0.003,0.622,-0.036,0.627,-0.076,0.629,-0.116,0.629,-0.157,0.624,-0.198,0.616,-0.238,0.605,-0.278,0.591,-0.318,0.573,-0.357,0.556,-0.388,0.532,-0.424,0.506,-0.459,0.476,-0.491,0.444,-0.521,0.409,-0.549,0.371,-0.573,0.332,-0.596,0.29,-0.614,0.247,-0.63,0.202,-0.642,0.157,-0.65,0.11,-0.655,0.062,-0.656,0.015,-0.654,-0.033,-0.647,-0.08,-0.636,-0.126,-0.622,-0.172,-0.604,-0.216,-0.582,-0.259,-0.556,-0.3,-0.527,-0.338,-0.494,-0.374,-0.459,-0.407,-0.42,-0.438,-0.378,-0.464,-0.334,-0.488,-0.287,-0.508,-0.238,-0.523,-0.188,-0.535,-0.136,-0.543,-0.083,-0.546,-0.029,-0.545,0.026,-0.54,0.08,-0.53,0.134,-0.516,0.188,-0.497,0.24,-0.474,0.291,-0.447,0.341,-0.416,0.388,-0.387,0.426,-0.348,0.469,-0.306,0.509,-0.261,0.545,-0.213,0.578,-0.162,0.607,-0.108,0.633,-0.052,0.653,0.005,0.67,0.064,0.682,0.124,0.689,0.185,0.691,0.246,0.688,0.307,0.681,0.368,0.668,0.428,0.65,0.486,0.628,0.543,0.601,0.598,0.569,0.65,0.533,0.7,0.492,0.746,0.447,0.789,0.399,0.828,0.347,0.863,0.291,0.893,0.233,0.919,0.172,0.94,0.109,0.956,0.044,0.967,-0.022,0.972,-0.09,0.972,-0.158,0.967,-0.226,0.956,-0.293,0.939,-0.36,0.917,-0.426,0.89,-0.49,0.858,-0.552,0.82,-0.612,0.778,-0.668,0.731,-0.722,0.688,-0.764,0.633,-0.81,0.574,-0.852,0.512,-0.889,0.447,-0.921,0.379,-0.948,0.309,-0.97,0.237,-0.985,0.163,-0.996,0.089,-1.0,0.089,-1.0]], N = [[0.29,-0.136],[-0.182,0.106],[0.556,-0.388],[-0.386,0.426],[-0.433,0.608],[-0.653,0.716],[-0.682,0.343],[-0.719,0.084],[-0.766,0.456],[-0.196,0.477],[-0.556,1.0],[0.688,-0.764]];
  const inicio = [.72, .71, .6, .58, 0], curvas = T.map((p) => { const c = [0]; for (let i = 2; i < p.length; i += 2) c.push(c[c.length - 1] + Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1])); return c; });
  const maior = curvas[4][curvas[4].length - 1], perto = N.map(() => [9, 0]);
  T.forEach((p, k) => { const c = curvas[k], L = c[c.length - 1], n = Math.round(L * (k === 4 ? 760 : 620)); let j = 0;
    for (let q = 0; q < n; q++) { const s = q / n * L; while (j < c.length - 2 && c[j + 1] < s) j++;
      const f = (s - c[j]) / ((c[j + 1] - c[j]) || 1), x = p[2 * j] + (p[2 * j + 2] - p[2 * j]) * f, y = p[2 * j + 1] + (p[2 * j + 3] - p[2 * j + 1]) * f, o = inicio[k] + s / maior * (k === 4 ? .95 : 1);
      N.forEach((v, i) => { const d = Math.hypot(v[0] - x, v[1] - y); if (d < perto[i][0]) perto[i] = [d, o]; });
      const longe = rnd() < .3, sp = longe ? .034 : .0085, g = rnd() < .035; grao(x + gs() * sp, y + gs() * sp, g ? 2.1 + rnd() * 1.1 : .7 + rnd() * .75, g ? .95 : (longe ? .16 : .34) + rnd() * .42, o, 0); } });
  N.forEach((v, i) => grao(v[0], v[1], 4.4, 1, perto[i][1], 1));
} else if (tela.dataset.forma === 'projetor') {
  const lente = -1.72, tx = 1.16, mx = .6, my = .84, canto = (a, b) => [tx + a * mx, b * my * (1 + a * .07)];
  const linha = (p, q, n, sp, a, o0, o1) => { for (let i = 0; i < n; i++) { const f = rnd(), g = rnd() < .03; grao(p[0] + (q[0] - p[0]) * f + gs() * sp, p[1] + (q[1] - p[1]) * f + gs() * sp, g ? 2.2 : .7 + rnd() * .8, g ? .95 : a * (.5 + rnd()), o0 + (o1 - o0) * f, 0); } };
  for (const r of [.2, .14, .06]) for (let i = 0; i < 2600 * r; i++) { const t = rnd() * 6.2832; grao(lente + Math.cos(t) * r * .42 + gs() * .005, Math.sin(t) * r + gs() * .005, .7 + rnd() * .9, .45 + rnd() * .5, .03, r === .06 ? 2 : 0); }
  for (const b of [-1, 1]) { linha([lente + .03, b * .19], canto(-1, b), 900, .007, .5, .05, .68); linha([lente + .03, b * .19], canto(1, b), 420, .007, .16, .05, .74); }
  for (let i = 0; i < 5200; i++) { const f = Math.pow(rnd(), .72), h = .17 + (.79 - .17) * f, g = rnd() < .02; grao(lente + .08 + (tx - mx - lente - .1) * f, (rnd() * 2 - 1) * h, g ? 2 : .6 + rnd() * .8, g ? .8 : .07 + rnd() * .3, .05 + f * .63, 0); }
  linha(canto(-1, -1), canto(-1, 1), 1000, .006, .62, .7, .72); linha(canto(1, -1), canto(1, 1), 1080, .006, .62, .78, .8);
  linha(canto(-1, 1), canto(1, 1), 760, .006, .62, .72, .78); linha(canto(-1, -1), canto(1, -1), 760, .006, .62, .72, .78);
  const kx = .74, volta = (r, n, sp, a) => { for (let i = 0; i < n; i++) { const t = rnd() * 6.2832; grao(tx + Math.cos(t) * r * kx + gs() * sp, Math.sin(t) * r + gs() * sp, .7 + rnd() * .8, a * (.5 + rnd()), .86, 0); } };
  volta(.56, 1500, .006, .62); volta(.52, 420, .005, .3);
  for (let h = 0; h < 12; h++) { const t = h * Math.PI / 6, r0 = h % 3 ? .43 : .38; linha([tx + Math.cos(t) * r0 * kx, Math.sin(t) * r0], [tx + Math.cos(t) * .475 * kx, Math.sin(t) * .475], h % 3 ? 50 : 110, .005, .7, .88, .92); }
  for (let i = 0; i < 60; i++) { const t = rnd() * 6.2832, r = .022 * Math.sqrt(rnd()); grao(tx + Math.cos(t) * r * kx, Math.sin(t) * r, .8 + rnd(), .9, .94, 2); }
} else if (tela.dataset.forma === 'roda') {
  for (const [raio, n, larg, o] of [[.92, 5200, .018, .1], [.84, 2600, .01, .2], [.17, 1500, .016, .6]]) for (let i = 0; i < n; i++) { const a = rnd() * Math.PI * 2, r = raio + gs() * larg;
    grao(Math.cos(a) * r, Math.sin(a) * r, .7 + rnd() * .9, .25 + rnd() * .45, o, 0); }
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6 + .13; for (let i = 0; i < 620; i++) { const r = .17 + .67 * rnd(), s = rnd() < .2 ? .03 : .007; grao(Math.cos(a) * r + gs() * s, Math.sin(a) * r + gs() * s, .7 + rnd() * .8, .2 + rnd() * .4, .3 + r * .4, 0); } }
  for (let i = 0; i < 1400; i++) { const x = rnd() * 2.6 - 1.3, y = -.95 + gs() * .05 + Math.sin(x * 6) * .03; grao(x, y, .7 + rnd() * .7, .1 + rnd() * .25, .9, 0); }
} else if (tela.dataset.forma === 'sistema') {
  const gira = (x, y) => [x * .95 + y * .31, y * .95 - x * .31], disco = (x, y, r, n, o, c) => { for (let i = 0; i < n; i++) { const t = rnd() * 6.2832, b = rnd() < .45, s = b ? r + gs() * .006 : r * Math.sqrt(rnd()); grao(x + Math.cos(t) * s, y + Math.sin(t) * s, .7 + rnd() * .9, (b ? .45 : .2) + rnd() * .45, o, c); } };
  disco(0, 0, .36, 5200, .04, 2);
  for (const [r, n, o] of [[.56, 1700, .35], [.78, 2100, .6], [1.02, 2500, .85]]) for (let i = 0; i < n; i++) { const t = rnd() * 6.2832; if (Math.sin(t) > 0 && Math.abs(Math.cos(t) * r) < .36) continue; const [x, y] = gira(Math.cos(t) * r, Math.sin(t) * r * .3), s = rnd() < .2 ? .02 : .005; grao(x + gs() * s, y + gs() * s, .7 + rnd() * .8, .22 + rnd() * .4, o, 0); }
  for (const [r, a, d, o] of [[.56, 5.1, .07, .4], [.78, 3.4, .055, .65], [1.02, .25, .085, .9]]) { const [x, y] = gira(Math.cos(a) * r, Math.sin(a) * r * .3); disco(x, y, d, 900, o, 1); }
} else if (tela.dataset.forma === 'modelo') {
  const caixa = (x, y, w, h, n, o, c, a) => { for (let i = 0; i < n; i++) { const borda = rnd() < .66, t = rnd() * 4, f = rnd() * 2 - 1, g = rnd() < .03;
    const [u, v] = !borda ? [f, rnd() * 2 - 1] : t < 1 ? [f, -1] : t < 2 ? [f, 1] : t < 3 ? [-1, f] : [1, f];
    grao(x + u * w + gs() * .006, y + v * h + gs() * .006, g ? 2 : .7 + rnd() * .8, g ? .9 : (borda ? .42 : .1) * a + rnd() * .4 * a, o, c); } };
  for (let k = 0; k < 6; k++) { const t = k * Math.PI / 3 + Math.PI / 6, x = Math.cos(t) * .84, y = Math.sin(t) * .78, o = .55 + k * .06;
    for (let i = 0; i < 460; i++) { const f = .24 + .52 * rnd(), s = rnd() < .25 ? .026 : .006; grao(x * f + gs() * s, y * f + gs() * s, .7 + rnd() * .8, .22 + rnd() * .35, .3 + f * .4, 0); }
    caixa(x, y, .15, .1, 950, o, 0, .9); }
  caixa(0, 0, .2, .15, 2600, .05, 2, 1);
} else {
  const P = [0, 1, 2, 3, 4].map((i) => [Math.sin(i * 1.2566) * .86, Math.cos(i * 1.2566) * .86 - .04]);
  for (let a = 0; a < 5; a++) for (let b = a + 1; b < 5; b++) { const n = a ? 260 : 620; for (let q = 0; q < n; q++) { const f = .13 + .74 * rnd(), s = rnd() < .25 ? .03 : .007;
    grao(P[a][0] + (P[b][0] - P[a][0]) * f + gs() * s, P[a][1] + (P[b][1] - P[a][1]) * f + gs() * s, .7 + rnd() * .8, (a ? .1 : .3) + rnd() * (a ? .16 : .4), a ? -9 : .1 + f * .75, 0); } }
  P.forEach(([x, y], i) => { for (let q = 0; q < 1500; q++) { const anel = rnd() < .62, t = rnd() * 6.2832, r = anel ? .15 + gs() * .007 : .15 * Math.sqrt(rnd()), g = rnd() < .03;
    grao(x + Math.cos(t) * r, y + Math.sin(t) * r, g ? 2 : .7 + rnd() * .8, g ? .9 : (anel ? .4 : .12) + rnd() * .4, i ? .93 : .02, i ? 0 : 2); } });
}
if (!gl) {
  const g = tela.getContext('2d'), h1 = document.querySelector('h1'), fe = document.querySelector('.fecho'), pf = fe.querySelector('p');
  let foto, W, H, d;
  const desenhar = () => { const ft = fe.getBoundingClientRect().top, no = Math.max(0, Math.min(1, 1 - ft / H * 1.15)), co = Math.max(0, 1 - scrollY / H * 1.3), fim = no > co;
    const base = fim ? pf.offsetTop : h1.getBoundingClientRect().top + scrollY, l = Math.max(200, Math.min(base, H * .8) - 78), e = Math.min(l / 2 * .97, W * .44 / LARGO);
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H); g.globalAlpha = Math.max(no, co); if (g.globalAlpha < .01) return;
    g.drawImage(foto, W / 2 - e * 1.15 * LARGO, 62 + l / 2 - e * 1.15 + (fim ? ft : -scrollY), e * 2.3 * LARGO, e * 2.3); };
  const montar = () => { d = Math.min(devicePixelRatio || 1, 2); W = tela.clientWidth; H = tela.clientHeight; tela.width = W * d; tela.height = H * d;
    foto = document.createElement('canvas'); foto.width = 1400 * LARGO; foto.height = 1400; const q = foto.getContext('2d'); const cor = claro() ? ['#1b1d33', '#1b1d33', '#5b6bd6'] : ['#f2f2f7', '#c9cff7', '#8f9eff']; q.globalCompositeOperation = claro() ? 'source-over' : 'lighter';
    for (let i = 0; i < G.length; i += 9) { q.globalAlpha = G[i + 3]; q.fillStyle = G[i + 5] > 1.5 ? (claro() ? '#e8692a' : '#ff9a62') : cor[Math.min(2, G[i + 8] * 3 | 0)]; q.beginPath(); q.arc(700 * LARGO + G[i] * 608, 700 - G[i + 1] * 608, G[i + 2] * 1.5, 0, 7); q.fill(); } desenhar(); };
  montar(); aoTrocar.push(montar); addEventListener('resize', montar); addEventListener('scroll', desenhar, { passive: true }); return;
}
const compilar = (t, s) => { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); return h; };
const pr = gl.createProgram();
gl.attachShader(pr, compilar(gl.VERTEX_SHADER, `attribute vec4 a;attribute vec2 b;attribute vec3 r;uniform vec2 u,c,m;uniform float e,f,t,d,al,pu,ro,cl;varying vec4 v;
void main(){float k=clamp(f*1.6-r.x*.42-abs(b.x)*.16,0.,1.);k=1.-pow(1.-k,3.);float w=1.-k;
 vec2 q=a.xy;q+=.0035*vec2(sin(t*.8+r.x*40.),cos(t*.7+r.y*50.));float an=w*(1.2+r.z*1.6);q=mat2(cos(an),sin(an),-sin(an),cos(an))*q;
 vec2 casa=c+q*e*(1.+w*.8),solto=vec2((r.x*2.-1.)*u.x*.56,(fract(r.y+ro*(.12+r.z*.3)+t*.0035*(r.z+.3))*2.-1.)*u.y*.56);
 vec2 p=mix(solto,casa,k);vec2 g=p-m;float l=length(g);p+=g/max(l,1.)*34.*exp(-l*l/9000.)*k;
 float luz=b.x<-1.?0.:exp(-pow((b.x-pu)*17.,2.))*k;
 float br=a.w*mix(.34,1.,k)*(1.+1.5*luz);vec3 cor=r.z<.34?vec3(.95,.95,.97):r.z<.7?vec3(.79,.81,.97):vec3(.56,.62,1.);if(b.y>1.5)cor=vec3(1.,.62,.4);if(cl>.5){cor=r.z<.7?vec3(.106,.114,.2):vec3(.357,.42,.84);if(b.y>1.5)cor=vec3(.91,.41,.165);br*=1.3;}
 cor=mix(cor,cl>.5?vec3(.91,.38,.12):vec3(1.,.58,.32),min(1.,luz*1.15));v=vec4(cor,min(1.,br)*al);
 gl_PointSize=(a.z*mix(1.,1.18,k)+luz*(b.y==1.?7.:1.2))*2.*d;gl_Position=vec4(p/(u*.5),0.,1.);}`));
gl.attachShader(pr, compilar(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec4 v;void main(){float l=length(gl_PointCoord-.5)*2.;float s=(1.-smoothstep(.55,1.,l))*v.a;gl_FragColor=vec4(v.rgb*s,s);}'));
gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return; gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(G), gl.STATIC_DRAW);
[['a', 4, 0], ['b', 2, 16], ['r', 3, 24]].forEach(([n, q, o]) => { const l = gl.getAttribLocation(pr, n); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, q, gl.FLOAT, false, 36, o); });
gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
const U = {}; ['u', 'c', 'm', 'e', 'f', 't', 'd', 'al', 'pu', 'ro', 'cl'].forEach((n) => { U[n] = gl.getUniformLocation(pr, n); });
let W = 0, H = 0, dpr = 1, mx = 1e5, my = 1e5, vx = 1e5, vy = 1e5, forma = quieto ? 1 : 0, antes = 0;
const medir = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = tela.clientWidth; H = tela.clientHeight; tela.width = W * dpr; tela.height = H * dpr; gl.viewport(0, 0, tela.width, tela.height); };
addEventListener('resize', medir); medir();
if (matchMedia('(hover: hover)').matches) { addEventListener('pointermove', (e) => { mx = e.clientX - W / 2; my = H / 2 - e.clientY; if (vx > 9e4) { vx = mx; vy = my; } }, { passive: true }); document.addEventListener('pointerleave', () => { mx = my = 1e5; vx = vy = 1e5; }); }
const suave = (x) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }, titulo = document.querySelector('h1'), fecho = document.querySelector('.fecho'), fim = fecho.querySelector('p');
const t0 = performance.now();
function pintar(agora) {
  const t = (agora - t0) / 1000, dt = Math.min(.05, t - antes); antes = t;
  const y = scrollY, ft = fecho.getBoundingClientRect().top;
  const noFim = suave(1 - ft / H * 1.15), noComeco = 1 - suave((y / H - .04) / .72);
  const alvo = Math.max(noComeco * (quieto ? 1 : suave((t - .15) / 2.6)), noFim);
  forma += (alvo - forma) * (quieto ? 1 : 1 - Math.exp(-dt * 7));
  const base = noFim > noComeco ? fim.getBoundingClientRect().top - ft : titulo.getBoundingClientRect().top + Math.min(y, H);
  const livre = Math.max(200, Math.min(base, H * .8) - 78), esc = Math.min(livre / 2 * .97, W * .44 / LARGO);
  vx += (mx - vx) * .14; vy += (my - vy) * .14;
  gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
  const c = claro(); gl.blendFunc(gl.ONE, c ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE); gl.uniform1f(U.cl, c ? 1 : 0);
  gl.uniform2f(U.u, W, H); gl.uniform2f(U.c, 0, H / 2 - 62 - livre / 2 + (noFim > noComeco ? -ft : y * .92)); gl.uniform2f(U.m, vx, vy);
  gl.uniform1f(U.e, esc); gl.uniform1f(U.f, forma); gl.uniform1f(U.t, quieto ? 0 : t); gl.uniform1f(U.d, dpr); gl.uniform1f(U.al, .3 + .7 * forma); gl.uniform1f(U.ro, quieto ? 0 : y / H);
  gl.uniform1f(U.pu, quieto || t < 2.6 ? -3 : ((t - 2.6) / 5.2 % 1) * 1.35 - .12);
  gl.drawArrays(gl.POINTS, 0, G.length / 9); requestAnimationFrame(pintar);
}
requestAnimationFrame(pintar);
})();
