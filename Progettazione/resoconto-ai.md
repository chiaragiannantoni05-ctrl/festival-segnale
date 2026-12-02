# Resoconto del lavoro con l'AI — Segnale

## Sessione 1

### 1.1
Ho chiesto di far caricare a `programma.html` gli eventi da `eventi.json` e `sedi.json` con `fetch`, con messaggi di caricamento, nessun evento ed errore e «Sede da definire»; di aggiungere a `info.html` il meteo di Torino da Open-Meteo; di spiegarmi gli errori che incontravo; di proporre un piano di prove.
### 1.2
Ho completato autonomamente e senza l'uso dell'AI i due file `eventi.json` e `sedi.json`.
### 1.3
Ho usato il codice proposto dall'AI:
  - schede: `caricaJSON`, `Promise.all`, `Map` per le sedi, `createElement` e `textContent`;
  - meteo: sezione con elenco di definizioni, script separato da quello di Swiper, CSS `.meteo` e `.stato-meteo`.
### 1.4
Ho modificato io i file:
  - `programma.html`: ho cancellato le sei schede scritte a mano, inserito la nuova sezione e lo script, poi corretto l'annidamento (avevo incollato la sezione dentro il vecchio `event-grid`, con titolo e `id` duplicati);
  - `info.html`: ho inserito la sezione «Meteo a Torino adesso» dopo «Come arrivare» e lo script del meteo dopo quello di Swiper;
  - `style.css`: ho aggiunto `.stato-eventi`, esteso la regola a 
  `.stato-meteo` e aggiunto le regole `.meteo`;
### 1.5
Ho verificato con Live Preview, non con il doppio clic, le prove su nome sede, `[]` in `eventi.json`, `sedi.json` rinominato, `sede_id` inesistente e dato meteo sbagliato e il sito a larghezza di telefono e di computer; tutte le verifiche sono risultate corrette. 

## Sessione 2

### 2.1
Ho chiesto all'AI come importare i due file CSV in un nuovo foglio Google («Segnale — dati») disattivando la conversione automatica dei tipi; di aggiornare `programma.html` per leggere eventi e sedi dai due indirizzi CSV pubblicati tramite la libreria Papa Parse invece che dai JSON; e di aggiornare la documentazione in `dati/SCHEMA.md`.
### 2.2
Ho creato autonomamente il foglio Google «Segnale — dati», importato i CSV nelle schede `eventi` e `sedi`, eliminato la scheda iniziale vuota e pubblicato entrambe le schede sul web.
### 2.3
Ho usato le soluzioni proposte dall'AI:
  - configurazione di Papa Parse con `download: true`, `header: true`, `transformHeader` e `transform` per gestire tutti i campi (compresi `id` e `sede_id`) come testo;
  - correzione degli URL di pubblicazione da `/pubhtml` a `/pub?...&output=csv` per scaricare i dati grezzi anziché la pagina HTML;
  - aggiornamento di `dati/SCHEMA.md` con la nuova fonte dati su Google Fogli, i tipi `string` e la manutenzione senza commit.
### 2.4
Ho modificato io i file:
  - `programma.html`: ho aggiornato gli indirizzi `URL_EVENTI` e `URL_SEDI` con i link CSV corretti;
  - `dati/SCHEMA.md`: ho aggiornato la descrizione delle entità, dei campi, della manutenzione e il diagramma ER;
  - `progettazione/resoconto-ai.md`: ho aggiunto il resoconto di questa seconda sessione.
### 2.5
Ho verificato con Live Preview che `programma.html` carichi correttamente le sei schede degli appuntamenti dai CSV pubblicati su Google Fogli, associando i nomi delle sedi tramite `sede_id`, e ho controllato i casi di errore e di «Sede da definire».