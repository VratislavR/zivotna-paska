# Životná páska

Finančný simulátor pre dospelých zasadený do slovenských reálií 2026. Jedno kolo = jeden rok života, hra končí v 65 rokoch.
Každý rok rozdelíš prebytok medzi rezervu, investície a život, robíš veľké rozhodnutia (bývanie, auto, rodina, práca, podnikanie, poistenie)
a znášaš dôsledky udalostí – porucha auta, strata práce, dedičstvo, prepad trhu, podvodná SMS.

**Hrať:** https://vratislavr.github.io/zivotna-paska/ (po zapnutí GitHub Pages)

## Autori

Ing. Vratislav Režo, PhD. a [Mgr. Anita Klimková](https://www.anitaklimkova.sk/)

## Ovládanie

- **? Návod** – interaktívny návod; na úvodnej obrazovke vysvetlí výber štartu, v hre hraciu obrazovku. Pri prvej návšteve sa spustí sám.
- **♪ Hudba** – podmazová hudba generovaná vo Web Audio (bez súborov a licencií). Voľba sa pamätá v prehliadači.
- **⛶** – celá obrazovka.
- **Seed** – rovnaké číslo = rovnaké udalosti aj výnosy trhu, na porovnanie dvoch stratégií.

## Súbory

- `index.html` – celá hra (pôvodná verzia, nezmenená logika).
- `js/doplnky.js` – návod, hudba, celá obrazovka napojené na hru.
- `js/navod.js`, `js/hudba.js` – prevzaté z hry [Von z klietky](https://github.com/VratislavR/von-z-klietky).

## Nasadenie

Statická stránka bez zostavovania. V repozitári: **Settings → Pages → Deploy from a branch → `main` / `(root)`**.
Lokálne: `python3 -m http.server` a otvoriť http://localhost:8000 (moduly JS nejdú cez `file://`).
