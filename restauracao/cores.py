"""A cor do tingimento em cada quadro do filme: python cores.py filme.mp4."""
import sys

import cv2
import numpy as np


def cor(quadro):
    p = cv2.resize(quadro, (120, 90), interpolation=cv2.INTER_AREA)
    g = cv2.cvtColor(p, cv2.COLOR_BGR2GRAY)
    if g.mean() <= 4 or not (g > 40).any():
        return None
    b, v, r = p[g > 40].mean(0)
    if (max(r, v, b) - min(r, v, b)) / max(r, v, b) < 0.18:
        return None
    if b > r and b > v and r <= v * 1.1:
        return 'azul'
    return 'rosa' if b > v * 1.05 else 'âmbar'


def main(caminho):
    v = cv2.VideoCapture(caminho)
    fps, conta, luz = v.get(cv2.CAP_PROP_FPS), {}, {}
    while True:
        ok, q = v.read()
        if not ok:
            break
        c = cor(q)
        if c:
            conta[c] = conta.get(c, 0) + 1
            luz[c] = luz.get(c, 0) + cv2.cvtColor(q, cv2.COLOR_BGR2GRAY).mean()
    total = sum(conta.values())
    for c, n in conta.items():
        print(f'{c}: {n / fps / 60:.1f} min, {100 * n / total:.1f}%, luz média {luz[c] / n:.0f}')


if __name__ == '__main__':
    main(sys.argv[1])
