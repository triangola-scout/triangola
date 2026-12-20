// La pagina «Novità» (#/novita) e il riquadro della pagina iniziale. Le novità si scrivono a mano in js/novita.js.
import { NOVITA } from './novita.js';
import { SEZIONI, TIPO } from './dati.js';
import { VERSIONE } from './feedback.js';

const CHIAVE = 'triangola.novitaVista'; // l'ultima versione di cui si è aperta la pagina
const leggi = () => { try { return localStorage.getItem(CHIAVE); } catch (e) { return null; } };
const segna = (v) => { try { localStorage.setItem(CHIAVE, v); } catch (e) { /* niente */ } };

// il blocco da mostrare: quello della versione del sito, altrimenti il più recente
const attuale = () => NOVITA.find((n) => n.versione === VERSIONE) || NOVITA[0];

// dove sta un livello: {livello, sezione}
function trova(id) {
  for (const s of SEZIONI) {
    const l = s.livelli.find((x) => x.id === id);
    if (l) return { livello: l, sezione: s };
  }
  console.warn(`novita.js: il livello «${id}» non esiste in dati.js`);
  return null;
}

// il riquadro nella pagina iniziale
export function riquadroNovita() {
  const n = attuale();
  if (!n) return '';
  const nuovo = leggi() !== n.versione;
  const quanti = (n.livelli || []).length + (n.rifatti || []).length;
  return `<a class="novita-riquadro ${nuovo ? 'nuovo' : ''}" href="#/novita">
      <span class="ic">✨</span>
      <span class="txt"><b>Versione ${n.versione}</b><span>${quanti ? `${quanti} livell${quanti === 1 ? 'o nuovo' : 'i nuovi'} o rifatt${quanti === 1 ? 'o' : 'i'}: guarda cosa c'è` : 'Guarda cosa c\'è di nuovo'}</span></span>
      ${nuovo ? '<span class="badge">Nuovo!</span>' : '<span class="stato">→</span>'}
    </a>`;
}

const scheda = (id, rifatto) => {
  const t = trova(id);
  if (!t) return '';
  const { livello: l, sezione: s } = t, tipo = TIPO[l.tipo];
  return `<a class="riga livello novita-livello" href="#/sezione/${s.n}/${encodeURIComponent(l.id)}">
      <span class="ic">${tipo.icona}</span>
      <span class="txt"><b>${l.titolo}${rifatto ? ' <span class="badge">rifatto</span>' : ''}</b>
        <span>Sezione ${s.n} · ${s.titolo} · ${tipo.nome} · ${l.coppia ? '👥 in coppia' : '👤 da soli'}${s.bloccata ? ' · 🔒 sezione speciale, si sblocca giocando' : ''}</span></span>
      <span class="stato">→</span></a>`;
};

const blocco = (n) => {
  let h = n.data ? `<p class="hint">${n.data}</p>` : '';
  if (n.testo) h += `<p>${n.testo}</p>`;
  const schede = (n.livelli || []).map((id) => scheda(id, false)).join('') + (n.rifatti || []).map((id) => scheda(id, true)).join('');
  if (schede) h += `<h3>Livelli nuovi</h3><p class="hint">Tocca un livello per andare alla sua sezione.</p>${schede}`;
  if (n.altro && n.altro.length) h += `<h3>E poi</h3><ul>${n.altro.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  return h;
};

export function paginaNovita(main) {
  const n = attuale();
  if (!n) {
    main.innerHTML = '<p><a href="#/" class="indietro">← Percorso</a></p><h2>Novità</h2><p>Per ora niente da segnalare.</p>';
    return;
  }
  segna(n.versione);
  const vecchie = NOVITA.filter((x) => x !== n);
  main.innerHTML = `<p><a href="#/" class="indietro">← Percorso</a></p>
    <h2>✨ Novità della versione ${n.versione}</h2>
    ${blocco(n)}
    ${vecchie.length ? `<h3>Versioni precedenti</h3>${vecchie.map((v) => `<details class="scheda"><summary><b>Versione ${v.versione}</b>${v.data ? ` · ${v.data}` : ''}</summary>${blocco(v)}</details>`).join('')}` : ''}
    <p class="hint">Tutte le modifiche, anche le più piccole, sono nel <a href="https://github.com/triangola-scout/triangola/blob/main/CHANGELOG.md" target="_blank" rel="noopener">registro delle versioni</a>.</p>`;
}
