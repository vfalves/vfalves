export default function initForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const statusMsg = document.getElementById('formStatus');

  if (!form) return;

  // Regex simples para e-mail
  const isValidEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  // Função de validação de campo único
  const validateField = (field) => {
    const parent = field.parentElement;
    const value = field.value.trim();
    let isValid = true;

    if (field.name === 'email') {
      isValid = isValidEmail(value);
    } else {
      isValid = value !== '';
    }

    // Alterna classes CSS visualmente
    if (isValid) {
      field.classList.remove('invalid');
      field.classList.add('valid');
    } else {
      field.classList.remove('valid');
      field.classList.add('invalid');
    }
    return isValid;
  };

  // Validação ao sair do campo (Blur)
  const inputs = form.querySelectorAll('input:not([type="hidden"]), textarea');
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      // Remove o erro assim que começa a digitar novamente
      if (input.classList.contains('invalid')) {
        input.classList.remove('invalid');
      }
    });
  });

  // Envio do Formulário
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1. Verificação Honeypot (Anti-Spam)
    const trapField = document.getElementById('trap-field');
    if (trapField.value !== '') {
      // Se o campo invisível tem valor, é um robô.
      console.warn('Bot detectado.');
      return; // Aborta silenciosamente
    }

    // 2. Validação final de todos os campos
    let isFormValid = true;
    inputs.forEach(input => {
      if (!validateField(input)) isFormValid = false;
    });

    if (!isFormValid) {
      statusMsg.textContent = 'Por favor, corrija os erros acima.';
      statusMsg.className = 'form-status error';
      return;
    }

    // 3. Simulação de Envio (Loading State)
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Enviando...';
    submitBtn.disabled = true;

    try {
      // Aqui você usaria fetch() para seu backend ou serviço como Formspree
      // Exemplo real:
      // await fetch("https://formspree.io/f/SEU_CODIGO", { method: 'POST', body: new FormData(form) ... });
      
      // Simulando delay de rede de 1.5s
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Sucesso
      statusMsg.textContent = 'Mensagem enviada com sucesso! Em breve entrarei em contato.';
      statusMsg.className = 'form-status success';
      form.reset();
      inputs.forEach(i => i.classList.remove('valid')); // Reseta bordas verdes

    } catch (error) {
      statusMsg.textContent = 'Erro ao enviar. Tente novamente mais tarde.';
      statusMsg.className = 'form-status error';
    } finally {
      // Restaura botão
      submitBtn.innerHTML = originalBtnText;
      submitBtn.disabled = false;
      
      // Limpa mensagem de sucesso após 5 segundos
      setTimeout(() => {
        statusMsg.textContent = '';
      }, 5000);
    }
  });
}