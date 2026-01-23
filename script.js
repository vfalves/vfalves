document.addEventListener('DOMContentLoaded', () => {
    
    // --- EFEITO DE DIGITAÇÃO (Typewriter) ---
    // O menu agora é controlado 100% pelo CSS (Hover),
    // então o JavaScript apenas gerencia a animação de texto.
    
    const txtElement = document.querySelector('.txt-type');
    if (txtElement) {
        const words = JSON.parse(txtElement.getAttribute('data-words'));
        const wait = txtElement.getAttribute('data-wait');
        
        let txt = '';
        let wordIndex = 0;
        let isDeleting = false;

        function type() {
            const current = wordIndex % words.length;
            const fullTxt = words[current];

            // Adiciona ou remove caracteres
            if (isDeleting) {
                txt = fullTxt.substring(0, txt.length - 1);
            } else {
                txt = fullTxt.substring(0, txt.length + 1);
            }

            txtElement.innerHTML = txt;

            // Velocidade da digitação
            let typeSpeed = 100;
            if (isDeleting) typeSpeed /= 2;

            // Lógica de troca de palavra
            if (!isDeleting && txt === fullTxt) {
                typeSpeed = wait; // Pausa no final da palavra
                isDeleting = true;
            } else if (isDeleting && txt === '') {
                isDeleting = false;
                wordIndex++;
                typeSpeed = 500; // Pausa antes de começar a próxima
            }

            setTimeout(type, typeSpeed);
        }

        type(); // Inicia o efeito
    }
});