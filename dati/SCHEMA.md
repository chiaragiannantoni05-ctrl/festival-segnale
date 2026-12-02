# Scheda dati del festival Segnale

Questa scheda descrive la struttura dei dati del sito, gestiti tramite un foglio Google («Segnale — dati») e pubblicati sul web in formato CSV. I file JSON presenti in `dati/` restano come copia di backup.

## 1. Entità

Il modello dei dati si basa su due entità principali, corrispondenti alle due schede del foglio Google:
* **Evento** (scheda `eventi`): rappresenta i singoli appuntamenti in programma (incontri, laboratori, mostre).
* **Sede** (scheda `sedi`): rappresenta gli spazi fisici in cui si svolgono gli appuntamenti.

---

## 2. Campi delle entità

*Nota: poiché i dati vengono letti tramite CSV, tutti i valori vengono interpretati come testo (`string`), inclusi gli identificativi numerici.*

### Entità `Evento` (scheda `eventi`)

| Campo | Tipo | Descrizione | Esempio |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Identificativo univoco dell'evento | `"1"` |
| `titolo` | `string` | Titolo dell'appuntamento | `"Lettere in movimento"` |
| `data` | `string` | Data dell'evento (formato ISO `AAAA-MM-GG`) | `"2026-06-12"` |
| `orario` | `string` | Orario di inizio (formato `HH:MM`) | `"10:00"` |
| `categoria` | `string` | Tipologia di appuntamento | `"Incontro"` |
| `descrizione` | `string` | Breve testo descrittivo dell'evento | `"Come cambia un messaggio..."` |
| `immagine` | `string` | Percorso relativo dell'illustrazione | `"assets/lettere-in-movimento.svg"` |
| `immagine_alt` | `string` | Testo alternativo per l'accessibilità | `"Lettere geometriche disposte su una griglia"` |
| `sede_id` | `string` | Riferimento all'ID della sede ospitante | `"1"` |

### Entità `Sede` (scheda `sedi`)

| Campo | Tipo | Descrizione | Esempio |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Identificativo univoco della sede | `"1"` |
| `nome` | `string` | Nome immaginario e riferimento reale | `"Officina Nord — Sede centrale"` |
| `indirizzo` | `string` | Indirizzo fisico a Torino | `"Corso Duca degli Abruzzi 24, Torino"` |

---

## 3. Chiave primaria

* **Evento**: il campo `id` (testuale) è la chiave primaria. È univoco all'interno della lista eventi e stabile nel tempo.
* **Sede**: il campo `id` (testuale) è la chiave primaria. È univoco all'interno della lista sedi e stabile nel tempo.

---

## 4. Relazione

* **Cardinalità**: uno-a-molti ($1:N$). Una **Sede** può ospitare più **Eventi**; ogni **Evento** si svolge in una sola **Sede**.
* **Chiave esterna**: il campo `Evento.sede_id` fa riferimento al campo `Sede.id`.

---

## 5. Quantità

* **Eventi**: `6` record totali (3 per venerdì 12 giugno, 3 per sabato 13 giugno).
* **Sedi**: `3` record totali (2 eventi ospitati per ciascuna sede).

---

## 6. Aggiornamento e manutenzione

* **Chi aggiorna**: il team editoriale o chi ha accesso in modifica al foglio Google «Segnale — dati».
* **Come**: modificando direttamente le righe nelle schede `eventi` e `sedi` del foglio Google pubblicato sul web, **senza bisogno di modificare file nel repository né effettuare commit**. Le modifiche diventano visibili sul sito al ricaricamento della pagina (compatibilmente con i tempi di aggiornamento della cache di Google).

---

## 7. Che cosa mostra la pagina

* **Pagina Programma (`programma.html`)**: scarica e analizza entrambi i CSV pubblicati (tramite la libreria Papa Parse), incrocia `Evento.sede_id` con `Sede.id` per ricavare il nome del luogo e genera dinamicamente le schede degli appuntamenti (mostrando immagine, data formattata, orario, categoria, titolo, descrizione e nome della sede, oppure «Sede da definire» se l'ID non corrisponde).
* **Altre pagine (`index.html`, `info.html`)**: utilizzano le informazioni delle sedi per elencare gli spazi, mostrare la galleria fotografica e posizionare i punti sulla mappa.

---

## Schema relazionale (ER)

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : "ospita"
    SEDE {
        string id PK "Chiave primaria"
        string nome
        string indirizzo
    }
    EVENTO {
        string id PK "Chiave primaria"
        string titolo
        string data
        string orario
        string categoria
        string descrizione
        string immagine
        string immagine_alt
        string sede_id FK "Riferimento a SEDE.id"
    }