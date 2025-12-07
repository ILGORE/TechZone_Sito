document.addEventListener('DOMContentLoaded', () => {
    // 1. Troviamo il pulsante hamburger
    const menuToggle = document.querySelector('.menu-toggle');
    // 2. Troviamo l'elemento NAV (che deve aprirsi/chiudersi)
    const mainNav = document.getElementById('mainNav');

    // 3. Aggiungiamo un ascoltatore al click del pulsante
    menuToggle.addEventListener('click', () => {
        // La magia di JavaScript:
        // Aggiunge la classe 'open' se non c'è, la rimuove se c'è.
        // La classe 'open' ha le regole CSS per rendere visibile il menu.
        mainNav.classList.toggle('open');
    });
});
// AGGIUNGI IL CODICE DEL MODULO SOTTO QUELLO DEL MENU MOBILE

document.addEventListener('DOMContentLoaded', () => {
    // Codice Menu Mobile (già implementato) ...

    // --- LOGICA DEL MODULO DI CONTATTO ---
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (form) { // Verifica che il modulo esista (solo in contatti.html)
        form.addEventListener('submit', (event) => {
            event.preventDefault(); // Impedisce al modulo di ricaricare la pagina

            // Qui dovresti verificare i campi (validazione)
            const emailField = document.getElementById('email');
            
            if (!emailField.value.includes('@')) {
                formStatus.textContent = 'Errore: Inserisci un indirizzo email valido.';
                formStatus.style.color = '#ff4500'; // Rosso
                return; // Ferma l'invio
            }

            // Simula l'invio del modulo (in un sito reale, qui useresti una API)
            
            // Messaggio di Successo
            formStatus.textContent = 'Grazie! Il tuo messaggio è stato inviato con successo e ti risponderemo presto.';
            formStatus.style.color = '#4CAF50'; // Verde
            
            form.reset(); // Svuota i campi del modulo
        });
    }
});