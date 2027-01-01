# Restauração de uma cena de filme mudo

Código do artigo sobre [*A Carruagem Fantasma*](https://anac-borba.github.io/artigos/carruagem-fantasma/) (1921). É o começo de um laboratório de restauração de cinema.

- `restaurar.py`: estabiliza, iguala a exposição, apaga a sujeira com os quadros vizinhos e refaz o tingimento. Nenhum quadro é inventado.
- `cena.py`: roda tudo no plano da carruagem sobre o mar e mede o resultado, inclusive com sujeira artificial de posição conhecida.
- `cores.py`: classifica a cor de cada quadro do filme inteiro.

O filme está em domínio público no Brasil e nos Estados Unidos. As cópias vêm do Internet Archive: [imagem da cena](https://archive.org/details/ThePhantomCarriage_201405) e [medidas do filme inteiro](https://archive.org/details/ThePhantomCarriage). O som não foi usado.

```bash
pip install numpy opencv-python-headless
python cena.py trecho.mp4 INICIO FIM
python cores.py filme.mp4
```
