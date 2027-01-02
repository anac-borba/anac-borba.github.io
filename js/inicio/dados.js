import { PROJETOS as CORES } from './formas.js?v=4'

export const PROJETOS = CORES.map(p => {
  const s = document.querySelector(`.cena[data-id="${p.id}"]`), t = c => s.querySelector(c).textContent
  return { ...p, nome: t('h2'), area: t('.area'), texto: t('.frase'), resultado: t('.resultado'), feito: t('.feito'), grupos: s.dataset.grupos.split(' '), links: [...s.querySelectorAll('.links a')] }
})
