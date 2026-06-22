const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    document.body.classList.toggle('menu-open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      document.body.classList.remove('menu-open');
    });
  });
}

const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach((item) => {
  const button = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');

  if (button && answer) {
    button.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      faqItems.forEach((otherItem) => {
        const otherAnswer = otherItem.querySelector('.faq-answer');
        otherItem.classList.remove('active');
        if (otherAnswer) otherAnswer.style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  }
});

const contactForm = document.querySelector('#getStartedForm');
const successMessage = document.querySelector('#successMessage');
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzfh5F_gCZp4_TyUdMVU7Tb_rJJU_J6-nCdqKqEHuK5CZ0hlS7PtQAbC0_rpyHQny9L/exec';

if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const data = {};

    formData.forEach((value, key) => {
      if (data[key]) {
        if (!Array.isArray(data[key])) data[key] = [data[key]];
        data[key].push(value);
      } else {
        data[key] = value;
      }
    });

    console.log('9thVisionLabs form submission:', data);

    if (GOOGLE_SCRIPT_URL.includes('PASTE_GOOGLE_APPS_SCRIPT')) {
      if (successMessage) successMessage.style.display = 'block';
      contactForm.reset();
      return;
    }

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: JSON.stringify(data),
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (successMessage) successMessage.style.display = 'block';
      contactForm.reset();
    } catch (error) {
      console.error('Form submission failed:', error);
      alert('Something went wrong. Please try again or contact us directly by email.');
    }
  });
}
