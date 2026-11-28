const WEDDING_CONFIG = {
    sposi: {
        nomi: "Alessio & Vanessa",
        iniziali: "A & V",
        dataTesto: "4 Dicembre 2027",
        citta: "Da definire", // Es. "Roma" o "Milano"
        // Formato obbligatorio per il countdown: "AAAA-MM-GGTHH:MM:SS"
        dataCountdown: "2027-12-04T11:00:00",
        anno: "2027"
    },

    cerimonia: {
        orario: "Ore 11:00",
        luogo: "Nome Chiesa o Comune",
        indirizzo: "Via Roma 1, Città",
        linkMaps: "https://maps.google.com/?q=Italia"
    },

    ricevimento: {
        orario: "A seguire (ore 13:30)",
        luogo: "Nome Location / Villa",
        indirizzo: "Via dei Colli 10, Città",
        linkMaps: "https://maps.google.com/?q=Italia"
    },

    rsvp: {
        dataLimite: "31 Ottobre 2027",
        // Incolla qui il link del tuo form gratuito creato su formspree.io
        formspreeUrl: "https://formspree.io/f/IL_TUO_ID_FORMSPREE"
    },

    regalo: {
        messaggio: "La vostra presenza è il regalo più grande. Se desiderate contribuire al nostro viaggio di nozze, potete farlo qui:",
        intestatario: "Alessio [Cognome] e Vanessa [Cognome]",
        causale: "Regalo matrimonio Alessio e Vanessa",
        iban: "IT00 X000 0000 0000 0000 0000 000"
    },

    foto: {
        // Quando avrai l'album su Google Foto o iCloud, incolla il link qui (altrimenti lascia "")
        linkAlbum: "",
        testoBottoneAlbum: "Vai all'Album Condiviso (in arrivo)",
        // Dopo il matrimonio, metti le foto nella cartella img/ e scrivi qui i nomi dei file:
        // Esempio: ["foto1.webp", "foto2.webp", "foto3.webp"]
        elencoFoto: []
    }
};