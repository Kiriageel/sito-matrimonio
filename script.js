// ==========================================
// 1. COUNTDOWN MATRIMONIO
// ==========================================
// MODIFICA QUI: Inserisci data e ora nel formato "YYYY-MM-DDTHH:MM:SS"
const weddingDate = new Date("2027-06-20T11:00:00").getTime();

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
// 2. PULSANTE "COPIA IBAN"
// ==========================================
const copyBtn = document.getElementById("copy-iban-btn");
const ibanText = document.getElementById("iban-text");
const feedback = document.getElementById("copy-feedback");

copyBtn.addEventListener("click", () => {
    // Rimuove eventuali spazi prima di copiare l'IBAN negli appunti
    const cleanIban = ibanText.innerText.replace(/\s+/g, "");
    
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