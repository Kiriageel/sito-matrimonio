# Sito Matrimonio — Alessio & Vanessa (4 Dicembre 2027)

Sito statico gratuito ospitato su **GitHub Pages** per gestire informazioni dell'evento, conferme di partecipazione (RSVP e allergie), coordinate bancarie e galleria fotografica.

## Struttura del progetto

- `config.js` — **File principale da modificare**: contiene tutti i testi, le date, i luoghi, l'IBAN e l'elenco delle foto.
- `index.html` — Struttura della pagina (non serve modificarla per cambiare i dati).
- `style.css` — Stile grafico e colori (modificabili nella sezione `:root` in cima al file).
- `script.js` — Logica per il caricamento dati, il countdown e il tasto "Copia IBAN".
- `img/` — Cartella dove inserire la foto di copertina e gli scatti del matrimonio.

## Come configurare il sito

### 1. Modificare dati, luoghi e IBAN
Apri il file `config.js` e aggiorna i valori tra virgolette:
- **sposi**: nomi, città e `dataCountdown` (nel formato `"AAAA-MM-GGTHH:MM:SS"`).
- **location**: nome della location, indirizzo, orari di cerimonia e ricevimento e link di Google Maps
- **regalo**: intestatario, causale e IBAN (gli spazi vengono rimossi in automatico dal pulsante "Copia IBAN").

### 2. Attivare il modulo RSVP (Conferme e Allergie)
1. Crea un account gratuito su [Formspree.io](https://formspree.io/).
2. Crea un nuovo form (**+ New Form**) collegato alla tua email.
3. Copia l'URL del form (es. `https://formspree.io/f/xzyabcde`).
4. Incollalo nel campo `rsvp.formspreeUrl` dentro `config.js`.

### 3. Aggiungere le foto (dopo il matrimonio)
- **Foto di copertina:** salva una foto come `img/hero.jpg` e decommenta la riga `background: ...` dentro `.hero` nel file `style.css`.
- **Galleria sul sito:** comprimi le foto migliori (consigliato formato `.webp` o `.jpg` sotto i 500 KB), caricale nella cartella `img/` e aggiungi i nomi dei file nell'array `foto.elencoFoto` in `config.js` (es. `["foto1.webp", "foto2.webp"]`).
- **Album ad alta risoluzione:** crea un album condiviso su Google Foto o iCloud e incolla il link in `foto.linkAlbum` dentro `config.js`.

### 4. Pubblicare gli aggiornamenti
Dopo ogni modifica in VS Code, carica i file aggiornati su GitHub (tramite **Commit & Sync** su VS Code oppure **Upload files** dal browser). GitHub Pages aggiornerà il sito online in circa 1-2 minuti.

## Privacy
Il file `index.html` include il tag `<meta name="robots" content="noindex, nofollow">` per impedire ai motori di ricerca (come Google) di indicizzare la pagina e l'IBAN.