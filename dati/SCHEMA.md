# Scheda dati del festival Segnale

Questa scheda descrive la struttura dei dati del sito. I dati stanno in due tabelle di **Supabase** (`eventi` e `sedi`) e il sito li legge con la libreria `supabase-js`. I file JSON presenti in `dati/` restano come copia di backup: il sito non li legge.

## 1. Entità

Il modello dei dati si basa su due entità principali, corrispondenti alle due tabelle del database:
* **Evento** (tabella `eventi`): rappresenta i singoli appuntamenti in programma (incontri, laboratori, mostre).
* **Sede** (tabella `sedi`): rappresenta gli spazi fisici in cui si svolgono gli appuntamenti.

---

## 2. Campi delle entità

*Nota: i tipi indicati sono quelli con cui i valori arrivano nel codice JavaScript. Da Supabase `id` e `sede_id` arrivano come **numeri** (`number`), non come testo; le coordinate sono numeri decimali.*

### Entità `Evento` (tabella `eventi`)

| Campo | Tipo | Descrizione | Esempio |
| :--- | :--- | :--- | :--- |
| `id` | `number` | Identificativo univoco dell'evento | `1` |
| `titolo` | `string` | Titolo dell'appuntamento | `"Lettere in movimento"` |
| `data` | `string` | Data dell'evento (formato ISO `AAAA-MM-GG`) | `"2026-06-12"` |
| `orario` | `string` | Orario di inizio (formato `HH:MM`) | `"10:00"` |
| `categoria` | `string` | Tipologia di appuntamento | `"Incontro"` |
| `descrizione` | `string` | Breve testo descrittivo dell'evento | `"Come cambia un messaggio..."` |
| `immagine` | `string` | Percorso relativo dell'illustrazione | `"assets/lettere-in-movimento.svg"` |
| `immagine_alt` | `string` | Testo alternativo per l'accessibilità | `"Lettere geometriche disposte su una griglia"` |
| `sede_id` | `number` | Chiave esterna: riferimento all'`id` della sede ospitante | `1` |

### Entità `Sede` (tabella `sedi`)

| Campo | Tipo | Descrizione | Esempio |
| :--- | :--- | :--- | :--- |
| `id` | `number` | Identificativo univoco della sede | `1` |
| `nome` | `string` | Nome della sede nel festival (nome immaginario) | `"Officina Nord"` |
| `luogo` | `string` | Luogo reale a cui la sede fa riferimento | `Politecnico, sede Centrale`|
| `indirizzo` | `string` | Indirizzo fisico a Torino | `"Corso Duca degli Abruzzi 24, Torino"` |
| `immagine` | `string` | Percorso o indirizzo della fotografia della sede (galleria di `info.html`) | `assets/luoghi/sede-centrale.jpg` |
| `immagine_alt` | `string` | Testo alternativo della fotografia, per l'accessibilità | `Facciata della sede centrale del Politecnico, con l’ingresso su corso Duca degli Abruzzi` |
| `link_indicazioni` | `string` | Collegamento (`https://`) alle indicazioni stradali | `*(indirizzo web)*` |
| `latitudine` | `number` | Latitudine in gradi decimali, per il marcatore sulla mappa | circa `45.07` |
| `longitudine` | `number` | Longitudine in gradi decimali, per il marcatore sulla mappa | circa `7.68` |

---

## 3. Chiave primaria

* **Evento**: il campo `id` è la chiave primaria. È univoco all'interno della tabella `eventi` e stabile nel tempo.
* **Sede**: il campo `id` è la chiave primaria. È univoco all'interno della tabella `sedi` e stabile nel tempo.

---

## 4. Relazione

* **Cardinalità**: uno-a-molti ($1:N$). Una **Sede** può ospitare più **Eventi**; ogni **Evento** si svolge in una sola **Sede**.
* **Chiave esterna**: il campo `eventi.sede_id` fa riferimento al campo `sedi.id`. Essendo un vincolo del database, Supabase non accetta un `sede_id` che non corrisponda a una sede esistente.

---

## 5. Quantità

* **Eventi**: `6` record totali (3 per venerdì 12 giugno, 3 per sabato 13 giugno).
* **Sedi**: `3` record totali (2 eventi ospitati per ciascuna sede).

---

## 6. Aggiornamento e manutenzione

* **Chi aggiorna**: il team editoriale o chi ha accesso in modifica al progetto Supabase.
* **Come**: dal pannello di Supabase (**Table Editor**), modificando direttamente le righe delle tabelle `eventi` e `sedi`, **senza bisogno di modificare file nel repository né effettuare commit**. Le modifiche diventano visibili sul sito al ricaricamento della pagina.
* **Attenzione ai riferimenti**: prima di eliminare o cambiare l'`id` di una sede, verificare che nessun evento la usi come `sede_id`.

---

## 7. Accesso e sicurezza

* **Sola lettura per il sito**: sulle tabelle `eventi` e `sedi` è attiva la Row Level Security con una regola che consente solo la **lettura** (`SELECT`) a chiunque. Non esistono regole di scrittura: dal sito nessuno può inserire, modificare o cancellare righe.
* **Chiavi nel codice**: nel codice del sito stanno solo l'indirizzo del progetto e la **publishable key** (comincia con `sb_publishable_`). È pensata per essere pubblica, perché i dati sono protetti dalle regole di accesso.
* **Chiave segreta**: la **secret key** non va mai inserita nel sito né nella repository.

---

## 8. Che cosa mostra la pagina

* **Pagina Programma (`programma.html`)**: legge le tabelle `eventi` e `sedi` da Supabase, incrocia `eventi.sede_id` con `sedi.id` per ricavare il nome del luogo e genera dinamicamente le schede degli appuntamenti (immagine, data formattata, orario, categoria, titolo, descrizione e nome della sede, oppure «Sede da definire» se l'`id` non corrisponde). Sono previsti i messaggi di caricamento, di nessun evento e d'errore.
* **Pagina Info e luoghi (`info.html`)**: legge `sedi` ed `eventi` e genera:
  * la **galleria** (Swiper), con una fotografia per sede, testo alternativo e didascalia con luogo e indirizzo;
  * le **schede delle sedi**, con luogo, nome nel festival, indirizzo, collegamento alle indicazioni e l'elenco degli eventi ospitati (o un messaggio se non ne ospita);
  * la **mappa** (Leaflet, con dati di OpenStreetMap), con un marcatore per ogni sede nella posizione data da `latitudine` e `longitudine`.
* **Home (`index.html`)**: presenta il festival e i luoghi con testi scritti nella pagina.

---

## Schema relazionale (ER)

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : "ospita"
    SEDE {
        number id PK "Chiave primaria"
        string nome
        string luogo
        string indirizzo
        string immagine
        string immagine_alt
        string link_indicazioni
        number latitudine
        number longitudine
    }
    EVENTO {
        number id PK "Chiave primaria"
        string titolo
        string data
        string orario
        string categoria
        string descrizione
        string immagine
        string immagine_alt
        number sede_id FK "Riferimento a SEDE.id"
    }
```