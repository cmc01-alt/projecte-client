# PcComponentes - Projecte LLM passat a React

Projecte de la UT2 de **Desenvolupament Web en Entorn Client (DWeC)** de 2n de DAW.

He agafat el projecte de grup de **LLM de 1r de DAW** (un clon de la botiga online PcComponentes, fet amb HTML, CSS, JavaScript, PHP i MySQL) i l'he passat a **React + Vite**.

- Projecte original de 1r: https://github.com/YagoESP/PROYECTO_DAW1_LLM
- Web desplegada a Netlify: https://projecte-client-carlos.netlify.app

## Què he simplificat respecte a l'original

- He tret la base de dades, el PHP, el login i el panell d'administració.
- Els productes ara es carreguen des d'un fitxer JSON (`public/data/products.json`) amb 16 productes.
- He tret els carrusels i algunes seccions per deixar la pàgina més senzilla.
- He reaprofitat el CSS original i he afegit els estils que calien per a la versió React.

## Funcionalitats

- **Llistat de productes** carregat amb `fetch` dins d'un `useEffect`.
- **Preus amb descompte**: badge amb el percentatge, preu final i preu original ratllat.
- **Finestra de detall** (`dialog`) en clicar un producte.
- **Filtre per categoria** amb els botons de la secció i amb el selector de la capçalera.
- **Cercador** per nom de producte (amb la lupa o amb Enter).
- **Ordenació** per preu (de menor a major) i per descompte més gran.
- **Cistella** feta amb `useImmer`: afegir productes, canviar quantitats, eliminar-los, total i comptador a la capçalera.

## Estructura

```
public/
  data/products.json      → dades dels productes
  images/                 → logo, productes i imatges del footer
plantilla/index.html      → HTML estàtic de partida (versió simplificada de l'original)
src/
  App.jsx                 → component principal (estat compartit: cerca, categoria i cistella)
  App.css                 → estils
  components/
    header.jsx            → logo, cercador i botó de la cistella
    cart.jsx              → panell lateral de la cistella
    banner.jsx            → banners promocionals
    main.jsx              → llistat, filtres i ordenació
    dialog.jsx            → finestra de detall del producte
    footer.jsx            → peu de pàgina
  functions/
    filter.jsx            → filtrar per categoria i text
    sort.jsx              → ordenar per preu o descompte
```

## Tecnologies

- React 19 + Vite
- use-immer
- Font Awesome (icones)
- Netlify (desplegament continu des de GitHub)

## Com executar-lo

```bash
npm install
npm run dev
```

Per generar la versió de producció:

```bash
npm run build
```
