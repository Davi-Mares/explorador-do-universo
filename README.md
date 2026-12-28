# 🔭 Explorador do Universo

**Astronomia em escala real.** Você pilota uma nave do Sistema Solar até a Via Láctea, com distâncias, tamanhos e posições de verdade, e guarda o que descobre no **Diário de bordo**.

> MVP do Trabalho de Conclusão de Curso de **Sistemas de Informação — UNEMAT, campus Sinop** · **Davi Alves Mares**

[![Validação dos dados](https://github.com/Davi-Mares/explorador-do-universo/actions/workflows/validar.yml/badge.svg)](https://github.com/Davi-Mares/explorador-do-universo/actions/workflows/validar.yml)

🌐 **Acesse:** https://davi-mares.github.io/explorador-do-universo/

[![Explorador do Universo: astronomia em escala real](img/site/preview.jpg)](https://davi-mares.github.io/explorador-do-universo/)

<p align="center">
  <img src="img/site/tela-explorador.jpg" width="32%" alt="Explorador: a nave em órbita de Saturno, com o painel do astro e o painel da nave">
  <img src="img/site/tela-via-lactea.jpg" width="32%" alt="Explorador: a Via Láctea vista de cima, com os braços espirais, a barra e o Sol marcado">
  <img src="img/site/tela-comparar.jpg" width="32%" alt="Comparador: a Terra e Júpiter lado a lado, na mesma escala">
</p>

## O que tem

- **Página inicial** — a Terra vista da órbita ao fundo, com o Sol nascendo atrás do horizonte (mapas de verdade da NASA; o brilho do ar é calculado).
- **Decolar** — o Explorador abre saindo de cima de Sinop (MT): a câmera sobe até aparecer a América do Sul e termina em órbita da Terra, com o dia e a noite de verdade. Dá para pular e para rever.
- **Explorar**, em três níveis de escala:
  - **Sistema Solar** — os planetas onde estão hoje (com o dia e a noite certos), a Lua e mais 10 luas, Plutão, Ceres, o Cinturão de Asteroides e as sondas Voyager 1 e 2, cada uma na sua trajetória de saída (JPL Horizons), com o céu de verdade ao fundo.
  - **Estrelas vizinhas** — 30 estrelas para visitar, as 9 mil visíveis a olho nu nas posições 3D reais e uma régua de distâncias.
  - **Via Láctea** — os braços espirais medidos (e a continuação provável deles do lado de lá do centro), a barra, a faixa de poeira e o halo, nebulosas, aglomerados, Sagitário A* e as galáxias vizinhas: as Nuvens de Magalhães, Andrômeda e a do Triângulo, viradas como as vemos daqui.

  Ao chegar num astro, a nave entra em órbita: arrastar gira em volta e a rodinha (ou W/S, ou dois dedos) aproxima. Cada astro avisa se o que aparece é 📷 imagem de verdade, 🧩 parte foto e parte ilustração ou 🎨 ilustração feita com medidas (como a Via Láctea, que ninguém fotografou de fora). Quando existe foto de verdade do astro, ela aparece redondinha ao lado do nome e abre grande, com o crédito oficial, num toque.
- **Comparar** — dois astros lado a lado, na mesma escala: de luas e planetas até galáxias e buracos negros.
- **Diário de bordo** — os verbetes do que você descobriu. São 67 astros, cada um com ficha técnica, as fontes com link e um desafio (67 desafios), mais 13 missões. Dá para **baixar em PDF**.

Funciona no computador e no celular, em pé ou deitado; em aparelhos mais simples a qualidade da imagem se ajusta sozinha para o voo ficar fluido. Sem cadastro: o progresso fica no navegador, e o site funciona offline (PWA).

**Segurança:** o site só roda o próprio código (política de segurança de conteúdo, a CSP), guarda a sua cópia do Three.js em `js/vendor/` em vez de buscar numa CDN e não envia nada para fora do aparelho.

## Como rodar

```bash
python3 -m http.server 8080      # ou: npm run servir
```

Abra **http://localhost:8080**. Não há dependências para instalar.

Para testar no celular, com ele na mesma rede Wi-Fi do computador, abra `http://IP-DO-COMPUTADOR:8080` (o IP aparece com `ipconfig` no Windows ou `ip addr` no Linux). O modo offline só funciona no `localhost` e no site publicado, porque os navegadores exigem HTTPS para isso.

## Validação automática

```bash
npm run validar     # ou: node testes/validar-dados.mjs
```

São mais de 500 verificações, em duas frentes:

- **O modelo contra eventos reais e leis físicas** — equinócios, oposições, periélios, 3ª lei de Kepler para planetas e luas, rotação pela IAU, coordenadas galácticas, buracos negros e as trajetórias das Voyager (a marca de 1 dia-luz da Voyager 1, em 18 de novembro de 2026, e a saída da heliosfera de cada uma, segundo a NASA).
- **A base de conhecimento** — todo astro tem ficha, pelo menos uma fonte com link e um desafio; toda foto tem o crédito oficial; os arquivos do modo offline existem.

O GitHub Actions roda tudo a cada envio.

## Estrutura

```text
├── index.html · explorador.html · comparar.html · diario.html · sobre.html
├── js/explorador/   # cálculos (astronomia.js), base de conhecimento (catalogo.js), cenas 3D e voo (main.js)
├── js/              # comparador, diário, PDF (pdf.js, diario-pdf.js), fotos (foto.js) e a cópia do Three.js (vendor/)
├── dados/           # estrelas do catálogo HYG (Hipparcos)
├── ferramentas/     # scripts Python que refazem os dados e os mapas (opcional)
├── testes/          # validação automática
└── css/ · img/ · pwa/
```

## Dados e imagens

Cada verbete do Diário mostra as suas fontes, com link. Em resumo:

- **Órbitas e fichas:** JPL/NASA (elementos orbitais, luas) e NASA NSSDC; eixos e rotação: IAU (Archinal et al., 2018). Contagem das luas dos planetas gigantes: NASA e JPL (junho de 2026).
- **Voyager 1 e 2:** posição e velocidade do [JPL Horizons](https://ssd.jpl.nasa.gov/horizons/) (novembro de 2026), conferidas com os elementos hiperbólicos publicados pelo JPL (S. Matousek, 1989), e as páginas da missão na NASA.
- **Estrelas:** catálogo HYG v4.0, a partir do Hipparcos (ESA) — `dados/estrelas.json` está sob CC BY-SA 4.0. As 30 estrelas para visitar têm a ficha com os dados do [SIMBAD](https://simbad.cds.unistra.fr/simbad/) (CDS, Estrasburgo).
- **Via Láctea:** braços medidos por Reid et al. (2019), barra de Wegg et al. (2015), disco de Bland-Hawthorn e Gerhard (2016), distância ao centro do GRAVITY (2019). Nebulosas e aglomerados: catálogos Messier e Caldwell do Hubble (NASA); Nebulosa de Órion: Menten et al. (2007); Sagitário A*: ESO e Event Horizon Telescope (primeira imagem em 2022 e luz polarizada em 2024).
- **Galáxias vizinhas:** distâncias de Li et al. (2021), Breuval et al. (2023), Pietrzyński et al. (2019) e Graczyk et al. (2020); inclinação, giro e estrutura de cada uma a partir de artigos e da NASA, ESA e ESO.
- **Fotos de verdade (no Diário e no Explorador):** NASA, JPL e ESA/Hubble (estas sob CC BY 4.0), cada uma com o crédito oficial junto da foto e na página [Sobre](https://davi-mares.github.io/explorador-do-universo/sobre.html).
- **Céu:** foto panorâmica da ESO/S. Brunier (CC BY 4.0).
- **Mapas:** [Solar System Scope](https://www.solarsystemscope.com/textures/) (CC BY 4.0), NASA (Blue Marble, New Horizons) e [Celestia](https://github.com/CelestiaProject/CelestiaContent) (CC BY) para as luas; Europa, Calisto e Encélado vêm dos mapas da NASA/JPL ([NASA 3D Resources](https://github.com/nasa/NASA-3D-Resources)), coloridos e completados por código. Nebulosas, galáxias, buracos negros e os mapas de Ceres e de Caronte são ilustrações feitas por código. A lista com todas as fontes das fichas está na página Sobre.
- **Three.js** 0.160 (MIT) para o 3D, copiado do pacote oficial do npm (licença em `js/vendor/three-LICENSE.txt`). As referências completas estão no documento do TCC.

---

<sub>Começou a partir da Wiki do Universo, trabalho da disciplina de Desenvolvimento Web ([aula-de-desenvolvimento-web](https://github.com/Davi-Mares/aula-de-desenvolvimento-web)).</sub>
