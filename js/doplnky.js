// Doplnky k pôvodnej hre: návod, celá obrazovka, podmazová hudba. Pôvodný skript v index.html sa nemení.
import { navod, KROKY_START, KROKY_HRA } from './navod.js';
import { zapni, vypni } from './hudba.js';
import { NAPOVEDA } from './napoveda.js';

const $ = id => document.getElementById(id);
const vHre = () => !$('screen-game').hidden;
const pamat = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };

// návod
let bezi = false;
const spusti = kroky => { if (bezi) return; bezi = true; navod(kroky).then(() => { bezi = false; }); };
$('btn-navod').addEventListener('click', () => spusti(vHre() ? KROKY_HRA : KROKY_START));
if (!pamat('zp-navod-start')) { pamat('zp-navod-start', 1); spusti(KROKY_START); }

// pri prvej hre vysvetli hraciu obrazovku; hudbu zapni, ak ju hráč nevypol
const povodnyStart = window.start;
window.start = roleKey => {
  povodnyStart(roleKey);
  if (pamat('zp-hudba') !== '0') hudba(true);
  if (!pamat('zp-navod-hra')) { pamat('zp-navod-hra', 1); spusti(KROKY_HRA); }
};

// informácie a nápoveda (vlastné okno: pôvodné closeModal() volá render(), ktoré na úvodnej obrazovke nemá stav hry)
$('btn-info').addEventListener('click', () => {
  const okno = document.createElement('div');
  okno.className = 'backdrop';
  okno.innerHTML = '<div class="modal napoveda" role="dialog" aria-modal="true">' + NAPOVEDA + '<div class="btn-row"><button>Zavrieť</button></div></div>';
  const zavri = () => { okno.remove(); removeEventListener('keydown', esc); $('btn-info').focus(); };
  const esc = e => { if (e.key === 'Escape') zavri(); };
  okno.addEventListener('click', e => { if (e.target === okno || e.target.closest('.btn-row button')) zavri(); });
  addEventListener('keydown', esc);
  document.body.append(okno);
  okno.querySelector('.btn-row button').focus();
});

// hudba
function hudba(on) {
  on ? zapni() : vypni();
  $('btn-hudba').setAttribute('aria-pressed', on);
  pamat('zp-hudba', on ? 1 : 0);
}
$('btn-hudba').addEventListener('click', () => hudba($('btn-hudba').getAttribute('aria-pressed') !== 'true'));

// celá obrazovka (prehliadač ju môže odmietnuť, napr. vo vloženom rámci)
$('btn-cela').addEventListener('click', () => {
  const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  p?.catch?.(() => {});
});
document.addEventListener('fullscreenchange', () => $('btn-cela').setAttribute('aria-pressed', !!document.fullscreenElement));
