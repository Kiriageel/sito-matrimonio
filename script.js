// ==========================================
// 1. POPOLAMENTO DATI DA config.js
// ==========================================
document.title = `${WEDDING_CONFIG.sposi.nomi} | Il Nostro Matrimonio`;
document.getElementById("nav-logo").innerText = WEDDING_CONFIG.sposi.iniziali;
document.getElementById("hero-names").innerText = WEDDING_CONFIG.sposi.nomi;
document.getElementById("hero-date").innerText = `${WEDDING_CONFIG.sposi.dataTesto} • ${WEDDING_CONFIG.sposi.citta}`;
document.getElementById("footer-text").innerText = `Con affetto, ${WEDDING_CONFIG.sposi.nomi} • ${WEDDING_CONFIG.sposi.anno}`;

// Location unica (Cerimonia + Ricevimento)
document.getElementById("location-luogo").innerText = WEDDING_CONFIG.location.luogo;
document.getElementById("location-indirizzo").innerText = WEDDING_CONFIG.location.indirizzo;
document.getElementById("location-orario-cerimonia").innerText = WEDDING_CONFIG.location.orarioCerimonia;
document.getElementById("location-orario-ricevimento").innerText = WEDDING_CONFIG.location.orarioRicevimento;
document.getElementById("location-maps").href = WEDDING_CONFIG.location.linkMaps;

// RSVP
document.getElementById("rsvp-deadline").innerText = WEDDING_CONFIG.rsvp.dataLimite;
document.getElementById("rsvp-form").action = WEDDING_CONFIG.rsvp.formspreeUrl;

// Lista Nozze / IBAN
document.getElementById("regalo-messaggio").innerText = WEDDING_CONFIG.regalo.messaggio;
document.getElementById("regalo-intestatario").innerText = WEDDING_CONFIG.regalo.intestatario;
document.getElementById("regalo-causale").innerText = WEDDING_CONFIG.regalo.causale;
document.getElementById("iban-text").innerText = WEDDING_CONFIG.regalo.iban;

// Foto e Album Condiviso
const albumLink = document.getElementById("album-link");
albumLink.innerText = WEDDING_CONFIG.foto.testoBottoneAlbum;
if (WEDDING_CONFIG.foto.linkAlbum) {
    albumLink.href = WEDDING_CONFIG.foto.linkAlbum;
} else {
    albumLink.style.opacity = "0.6";
    albumLink.style.pointerEvents = "none";
}

const galleryGrid = document.getElementById("gallery-grid");
if (WEDDING_CONFIG.foto.elencoFoto.length > 0) {
    galleryGrid.innerHTML = WEDDING_CONFIG.foto.elencoFoto
        .map(file => `<img src="img/${file}" alt="Foto matrimonio ${WEDDING_CONFIG.sposi.nomi}" loading="lazy">`)
        .join("");
} else {
    galleryGrid.innerHTML = `
        <div class="photo-placeholder">Foto in arrivo dopo il grande giorno</div>
        <div class="photo-placeholder">Foto in arrivo dopo il grande giorno</div>
        <div class="photo-placeholder">Foto in arrivo dopo il grande giorno</div>
    `;
}

// ==========================================
// 2. COUNTDOWN MATRIMONIO
// ==========================================
const weddingDate = new Date(WEDDING_CONFIG.sposi.dataCountdown).getTime();

const countdownInterval = setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance < 0) {
        clearInterval(countdownInterval);
        document.getElementById("countdown").innerHTML = "<p style='font-size:1.3rem;'>Oggi è il grande giorno!</p>";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = String(days).padStart(2, "0");
    document.getElementById("hours").innerText = String(hours).padStart(2, "0");
    document.getElementById("minutes").innerText = String(minutes).padStart(2, "0");
    document.getElementById("seconds").innerText = String(seconds).padStart(2, "0");
}, 1000);

// ==========================================
// 3. PULSANTE "COPIA IBAN"
// ==========================================
const copyBtn = document.getElementById("copy-iban-btn");
const feedback = document.getElementById("copy-feedback");

copyBtn.addEventListener("click", () => {
    const cleanIban = WEDDING_CONFIG.regalo.iban.replace(/\s+/g, "");
    
    navigator.clipboard.writeText(cleanIban).then(() => {
        feedback.innerText = "IBAN copiato negli appunti!";
        copyBtn.innerText = "Copiato ✓";
        setTimeout(() => {
            feedback.innerText = "";
            copyBtn.innerText = "Copia IBAN";
        }, 3000);
    }).catch(() => {
        feedback.innerText = "Seleziona e copia manualmente l'IBAN.";
    });
});

/* ==========================================
   DETTAGLI IN ORO ANTICO
   ========================================== */
.logo {
    color: var(--accent);
}

.subtitle {
    color: var(--gold);
    font-weight: 500;
}

.hero h1,
h2 {
    color: var(--accent);
}

.countdown div {
    border-color: var(--gold);
}

.schedule-row {
    border-top-color: var(--gold);
    border-bottom-color: var(--gold);
}

.iban-box {
    border-color: var(--gold);
}