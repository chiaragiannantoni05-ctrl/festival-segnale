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

## Sessione 3

### 3.1
Ho chiesto all'AI come generare da Supabase la galleria e le schede delle sedi in `info.html`, con messaggi di caricamento, nessuna sede ed errore; di spiegarmi i passaggi con più dettaglio; come sostituire la mappa uMap con Leaflet, con un marcatore per ogni sede; e di aggiornare `dati/SCHEMA.md` ai dati su Supabase.
### 3.2
Ho completato autonomamente e senza l'uso dell'AI [le tabelle `eventi` e `sedi` su Supabase, le regole di sola lettura, la lettura da Supabase in `programma.html`; i nuovi campi di `sedi`: `luogo`, `immagine`, `immagine_alt`, `link_indicazioni`, `latitudine`, `longitudine`].
### 3.3
Ho usato il codice proposto dall'AI:
  - galleria e schede: script `caricaSedi` con `Promise.all` su `sedi` ed `eventi`, `createElement` e `textContent`, filtro degli eventi per `sede_id`, Swiper avviato solo dopo l'arrivo delle fotografie (contenitore con `hidden` e `id="galleria-sedi"`);
  - mappa: Leaflet da CDN, un marcatore per sede da `latitudine` e `longitudine` nell'ordine `[latitudine, longitudine]`, `fitBounds`, attribuzione OpenStreetMap, contenitore `#mappa-sedi` con altezza nel CSS;
  - documentazione: `dati/SCHEMA.md` con tabelle Supabase, tipi `number`, chiave esterna, sola lettura, nuovi campi di `sedi` e diagramma ER.
### 3.4
Ho modificato io i file:
  - `info.html`: ho aggiunto il CSS e lo script di Leaflet, sostituito `iframe` uMap e collegamento a schermo intero con `#mappa-sedi`, aggiunto `hidden` e `id` al contenitore Swiper e inserito lo script `caricaSedi` dopo quello di Supabase; non ho usato `galleria.js`, perché i suoi selettori non corrispondono alla pagina;
  - `style.css`: ho chiuso il commento `/* ` rimasto aperto in fondo, aggiunto le regole per `h4` e per i link nelle schede, sostituito `.map-embed iframe` con `#mappa-sedi` (altezza e `z-index: 0`, perché la mappa non copra l'intestazione fissa);
  - `dati/SCHEMA.md`: ho sostituito la versione precedente con quella aggiornata [e compilato gli esempi dei nuovi campi];
  - `progettazione/resoconto-ai.md`: ho aggiunto il resoconto di questa terza sessione;
  - [altre modifiche fatte a mano oltre a quelle suggerite].
### 3.5
Ho verificato con Live Preview che `info.html` mostri [la galleria con le fotografie, le frecce e il contatore; le tre schede delle sedi con indirizzo, indicazioni ed eventi ospitati; la mappa con un marcatore per sede], controllando [i nomi delle colonne di `sedi` nel Table Editor, la console del browser (F12), le regole di sola lettura su Supabase]. Problemi incontrati e soluzioni: [es. `undefined` in pagina → nome di colonna corretto; altro].