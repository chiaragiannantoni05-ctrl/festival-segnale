// Programma di Segnale letto dal foglio Google pubblicato come CSV (schede eventi e sedi).
// 1. Indirizzi pubblicati: File > Condividi > Pubblica sul web, una scheda alla volta, formato CSV.
const FOGLIO = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQDWMe2rkcM87kUQu_qZjSXLbG04MrFLGPaNcq67BVEdI3hB35Z6vW6MVMQdF7BqHdoLfrUfbwxEtO6/pub';
const indirizzoEventi = FOGLIO + '?gid=0&single=true&output=csv';
const indirizzoSedi = FOGLIO + '?gid=1&single=true&output=csv';

const elenco = document.getElementById('elenco-eventi');
const messaggio = document.getElementById('messaggio');
let eventi = [];
let sedi = [];

function creaElemento(tag, classe, testo) {
  const elemento = document.createElement(tag);
  if (classe) elemento.className = classe;
  if (testo !== undefined) elemento.textContent = testo;
  return elemento;
}

function dataLeggibile(data) {
  // L'ora locale evita che il giorno cambi per effetto del fuso orario.
  const giorno = new Date(data + 'T12:00:00');
  if (Number.isNaN(giorno.getTime())) return data;
  return giorno.toLocaleDateString('it-IT', {
    weekday: 'long', day: 'numeric', month: 'long'
  });
}

// 2. Dal testo CSV a un elenco di oggetti: la prima riga dà i nomi dei campi.
async function leggiCsv(indirizzo, campiNecessari) {
  const risposta = await fetch(indirizzo);
  if (!risposta.ok) throw new Error('Foglio non disponibile: ' + risposta.status);
  const testo = await risposta.text();
  const risultato = Papa.parse(testo, { header: true, skipEmptyLines: true });
  const campi = risultato.meta.fields || [];
  // Un indirizzo sbagliato può rispondere con una pagina HTML invece che con il CSV.
  for (const campo of campiNecessari) {
    if (!campi.includes(campo)) throw new Error('Campo mancante nel foglio: ' + campo);
  }
  return risultato.data;
}

// 3. Ogni evento trova la propria sede. Nel CSV tutto è testo: "1", non 1.
function creaScheda(evento) {
  const chiave = valore => String(valore ?? '').trim();
  const sede = sedi.find(sede => chiave(sede.id) === chiave(evento.sede_id));
  if (!sede) console.warn('Sede inesistente per evento', evento.id, evento.sede_id);

  const scheda = creaElemento('article', 'event-card');
  const immagine = creaElemento('img');
  immagine.src = evento.immagine;
  immagine.alt = evento.immagine_alt;
  immagine.width = 900;
  immagine.height = 600;
  const corpo = creaElemento('div', 'event-body');
  const meta = creaElemento('p', 'event-meta',
    dataLeggibile(evento.data) + ' · ' + evento.orario + ' · ' + evento.categoria);
  const titolo = creaElemento('h3', '', evento.titolo);
  const descrizione = creaElemento('p', '', evento.descrizione);
  const luogo = creaElemento('p', 'event-place');
  const etichetta = creaElemento('strong', '', 'Sede: ');
  luogo.appendChild(etichetta);
  luogo.appendChild(document.createTextNode(sede ? sede.nome : 'Sede da definire'));
  corpo.append(meta, titolo, descrizione, luogo);
  scheda.append(immagine, corpo);
  return scheda;
}

// 4. Elenco vuoto oppure una scheda per ogni evento.
function mostraProgramma() {
  elenco.replaceChildren();
  if (eventi.length === 0) {
    messaggio.textContent = 'Nessun evento in programma.';
    return;
  }
  messaggio.textContent = eventi.length === 1
    ? '1 evento in programma.'
    : eventi.length + ' eventi in programma.';
  for (const evento of eventi) elenco.appendChild(creaScheda(evento));
}

// 5. Richiesta delle due schede, lettura del CSV e avvio del rendering.
async function caricaProgramma() {
  elenco.replaceChildren();
  messaggio.textContent = 'Caricamento del programma…';
  try {
    eventi = await leggiCsv(indirizzoEventi, ['id', 'titolo', 'data', 'orario', 'sede_id']);
    sedi = await leggiCsv(indirizzoSedi, ['id', 'nome']);
    mostraProgramma();
  } catch (errore) {
    elenco.replaceChildren();
    messaggio.textContent = 'Il programma non è disponibile. Riprova più tardi.';
    console.error(errore);
  }
}

caricaProgramma();
