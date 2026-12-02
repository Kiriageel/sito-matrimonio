// ==========================================
// 1. POPOLAMENTO DATI DA config.js
// ==========================================
document.title = `${WEDDING_CONFIG.sposi.nomi} | Il Nostro Matrimonio`;
document.getElementById("nav-logo").innerText = WEDDING_CONFIG.sposi.iniziali;
document.getElementById("hero-names").innerHTML = WEDDING_CONFIG.sposi.nomi.replace(" e ", ' <span class="amp">e</span> ');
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

// ==========================================
// 4. EASTER EGGS & INVIO RSVP AJAX
// ==========================================
const easterModal = document.getElementById("easter-egg-modal");
const easterImg = document.getElementById("easter-egg-img");
const easterCaption = document.getElementById("easter-egg-caption");
const easterCloseBtn = document.getElementById("easter-egg-close");

function showEasterEgg(eggConfig) {
    if (!eggConfig || !eggConfig.file) return;
    easterImg.src = eggConfig.file;
    easterCaption.innerText = eggConfig.messaggio || "";
    easterModal.classList.add("is-open");
    easterModal.setAttribute("aria-hidden", "false");
}

function closeEasterEgg() {
    easterModal.classList.remove("is-open");
    easterModal.setAttribute("aria-hidden", "true");
    easterImg.src = "";
}

easterCloseBtn.addEventListener("click", closeEasterEgg);
easterModal.addEventListener("click", (e) => {
    if (e.target === easterModal) closeEasterEgg();
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && easterModal.classList.contains("is-open")) {
        closeEasterEgg();
    }
});

// Easter Egg 1: 3 click sulla "e" dorata nel titolo
const ampEl = document.querySelector("#hero-names .amp");
if (ampEl && WEDDING_CONFIG.easterEggs?.kiss) {
    let ampClicks = 0;
    let ampTimer = null;

    ampEl.addEventListener("click", () => {
        ampClicks += 1;
        clearTimeout(ampTimer);

        if (ampClicks >= 3) {
            ampClicks = 0;
            showEasterEgg(WEDDING_CONFIG.easterEggs.kiss);
        } else {
            ampTimer = setTimeout(() => {
                ampClicks = 0;
            }, 1500);
        }
    });
}

// Easter Egg 2: 1 click su "A & V" in alto a sinistra
const navLogoEl = document.getElementById("nav-logo");
if (navLogoEl && WEDDING_CONFIG.easterEggs?.iSeeYou) {
    navLogoEl.addEventListener("click", () => {
        showEasterEgg(WEDDING_CONFIG.easterEggs.iSeeYou);
    });
}

// Easter Egg 3: Invio del form RSVP (invio AJAX a Formspree + gatto.gif)
const rsvpForm = document.getElementById("rsvp-form");
const rsvpSubmitBtn = document.getElementById("rsvp-submit-btn");
const rsvpStatus = document.getElementById("rsvp-status");

if (rsvpForm) {
    rsvpForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        rsvpStatus.innerText = "";
        rsvpStatus.className = "rsvp-status";

        const originalBtnText = rsvpSubmitBtn.innerText;
        rsvpSubmitBtn.disabled = true;
        rsvpSubmitBtn.innerText = "Invio in corso...";

        try {
            const response = await fetch(rsvpForm.action, {
                method: "POST",
                body: new FormData(rsvpForm),
                headers: { Accept: "application/json" }
            });

            if (response.ok) {
                rsvpForm.reset();
                rsvpStatus.innerText = "Grazie! La vostra conferma è stata registrata.";
                rsvpStatus.classList.add("is-success");
                if (WEDDING_CONFIG.easterEggs?.gatto) {
                    showEasterEgg(WEDDING_CONFIG.easterEggs.gatto);
                }
            } else {
                rsvpStatus.innerText = "Qualcosa è andato storto durante l'invio. Riprova tra poco.";
                rsvpStatus.classList.add("is-error");
            }
        } catch {
            rsvpStatus.innerText = "Connessione assente o errore di rete. Riprova.";
            rsvpStatus.classList.add("is-error");
        } finally {
            rsvpSubmitBtn.disabled = false;
            rsvpSubmitBtn.innerText = originalBtnText;
        }
    });
}