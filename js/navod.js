// Návod: postupne zvýrazní časti obrazovky a vysvetlí ich (prevzaté z hry Von z klietky).
// kroky: { sel (CSS selektor alebo null = stred obrazovky), nazov, text }
export const KROKY_START = [
  { sel: null, nazov: 'Vitaj v Životnej páske', text: 'Finančný simulátor pre dospelých v slovenských reáliách 2026. Prežiješ celý pracovný život od štartu až po <b>65 rokov</b>. Každé kolo je <b>jeden rok</b>: rozdelíš prebytok, urobíš veľké rozhodnutia a potom ťa zastihnú udalosti.' },
  { sel: '#scenarios', nazov: 'Štart do života', text: 'Vyber si východiskovú situáciu – s akým vzdelaním, vekom a zázemím začínaš. Od toho závisí, aké povolania máš k dispozícii.' },
  { sel: '#seedInput', nazov: 'Seed – rovnaký život znova', text: 'Rovnaké číslo = rovnaké udalosti aj výnosy trhu. Zahraj si ten istý život dvakrát s inou stratégiou a porovnaj výsledok.' },
  { sel: '.controls', nazov: 'Ovládanie', text: '<b>i</b> otvorí informácie a nápovedu so všetkými pojmami. <b>? Návod</b> spustí tento návod znova (v hre vysvetlí hraciu obrazovku). <b>♪ Hudba</b> zapne podmazovú hudbu, <b>⛶</b> prepne na celú obrazovku. Teraz si vyber štart a povolanie.' },
];
export const KROKY_HRA = [
  { sel: '.ribbon', nazov: 'Životná páska', text: 'Vývoj tvojho <b>čistého majetku</b> od štartu po 65 rokov. Červené bodky sú udalosti. Prerušovaná čiara je nula – pod ňou máš viac dlhov než majetku.' },
  { sel: '#kpis', nazov: 'Kľúčové čísla', text: '<b>Rezerva</b> v mesiacoch výdavkov (cieľ 3–6), <b>investície</b>, <b>dlhy</b>, koľko ti mesačne <b>zostáva</b>, <b>pasívny príjem</b> (4 % z majetku ročne) a <b>spokojnosť</b> – lebo život nie je len o číslach.' },
  { sel: '#stage', nazov: 'Priebeh roka', text: 'Tu sa odohráva rok: tipy na čo si dať pozor, tlačidlo <b>Prežiť rok</b>, potom <b>udalosť</b> s voľbou a nakoniec <b>ročná uzávierka</b> s poučením.' },
  { sel: '#freebar', nazov: 'Rozpočet – prebytok', text: 'Posuvníkmi rozdeľ mesačný prebytok medzi <b>rezervu</b>, <b>investície</b> a III. pilier. Farebný pás ukazuje pomer, červená časť sa minie na život.' },
  { sel: '#zivot', nazov: 'Výdavky na život a zlozvyky', text: '<b>Životný štýl</b> a <b>míňanie na seba</b> zvyšujú spokojnosť, ale aj mesačné výdavky. <b>Zlozvyky</b> – fajčenie, alkohol, hazard – stoja peniaze každý mesiac a časom škodia zdraviu aj rozpočtu. Skús, čo urobia s tvojou páskou.' },
  { sel: '#budget .chips', nazov: 'Veľké rozhodnutia', text: 'Bývanie, auto, rodina, práca, investičné byty, portfólio, poistenia, finančný poradca, III. pilier, rekvalifikácia a splácanie úverov.' },
  { sel: '#assets', nazov: 'Súvaha', text: 'Čo vlastníš a čo dlhuješ. Rozdiel je čistý majetok, ktorý kreslí páska hore.' },
  { sel: '#log', nazov: 'Denník', text: 'Záznam všetkého, čo sa stalo. Keď nevieš, prečo sa zmenili peniaze, pozri sem.' },
  { sel: null, nazov: 'Ciele', text: 'Vlastné bývanie do 40, rezerva do 50, <b>finančná nezávislosť do 65</b>. Na konci dostaneš hodnotenie celého života. Veľa šťastia!' },
];

export function navod(kroky) {
  return new Promise(hotovo => {
    const vrstva = document.createElement('div');
    vrstva.className = 'navod';
    vrstva.innerHTML = '<div class="navod-svetlo"></div><div class="navod-bublina" role="dialog" aria-modal="true" aria-labelledby="navod-nazov"></div>';
    document.body.append(vrstva);
    const svetlo = vrstva.firstElementChild, bublina = vrstva.lastElementChild;
    let i = 0;
    const koniec = () => { vrstva.remove(); removeEventListener('keydown', klav); removeEventListener('resize', ukaz); hotovo(); };
    function ukaz() {
      const k = kroky[i];
      const el = k.sel && document.querySelector(k.sel);
      const box = el && el.offsetParent ? el : null; // skrytý prvok = bublina v strede
      box?.scrollIntoView({ block: 'nearest' });
      bublina.innerHTML = `<small>${i + 1} / ${kroky.length}</small><h3 id="navod-nazov">${k.nazov}</h3><p>${k.text}</p>
        <div class="btns"><button data-n="preskoc">Preskočiť návod</button>${i ? '<button data-n="spat">Späť</button>' : ''}
        <button class="primary" data-n="dalej">${i === kroky.length - 1 ? 'Začať hrať' : 'Ďalej'}</button></div>`;
      if (box) {
        const r = box.getBoundingClientRect(), o = 8;
        Object.assign(svetlo.style, { display: 'block', left: r.left - o + 'px', top: r.top - o + 'px', width: r.width + 2 * o + 'px', height: r.height + 2 * o + 'px' });
        const bw = Math.min(420, innerWidth - 32), bh = bublina.offsetHeight;
        let left = r.right + 20, top = r.top;
        if (left + bw > innerWidth - 16) left = r.left - bw - 20;           // radšej vľavo
        if (left < 16) { left = Math.min(Math.max(16, r.left), innerWidth - bw - 16); top = r.bottom + 16; } // alebo pod
        if (top + bh > innerHeight - 16) top = Math.max(16, innerHeight - bh - 16);
        Object.assign(bublina.style, { left: left + 'px', top: top + 'px', transform: 'none' });
      } else {
        svetlo.style.display = 'none';
        Object.assign(bublina.style, { left: '50%', top: '50%', transform: 'translate(-50%, -50%)' });
      }
      bublina.querySelector('[data-n="dalej"]').focus();
    }
    const klav = e => { if (e.key === 'Escape') koniec(); if (e.key === 'ArrowRight') dalej(1); if (e.key === 'ArrowLeft' && i) dalej(-1); };
    function dalej(o) { i += o; if (i >= kroky.length) koniec(); else ukaz(); }
    bublina.addEventListener('click', e => {
      const n = e.target.closest('[data-n]')?.dataset.n;
      if (n === 'preskoc') koniec(); if (n === 'dalej') dalej(1); if (n === 'spat') dalej(-1);
    });
    addEventListener('keydown', klav); addEventListener('resize', ukaz);
    ukaz();
  });
}
