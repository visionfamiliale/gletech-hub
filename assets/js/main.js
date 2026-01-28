/* ================= HEADER : MENU MOBILE ================= */

const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

if (burger && nav) {
  burger.addEventListener('click', () => {
    nav.classList.toggle('nav-open');
    burger.classList.toggle('open');
  });
}

/* ================= TESTIMONIALS SLIDER ================= */

const testimonialCards = document.querySelectorAll(".testimonial-card");
const dots = document.querySelectorAll(".dot");

let currentIndex = 0;

function showTestimonial(index) {
  testimonialCards.forEach((card, i) => {
    card.classList.toggle("active", i === index);
    if (dots[i]) dots[i].classList.toggle("active", i === index);
  });
}

if (testimonialCards.length > 0) {
  setInterval(() => {
    currentIndex = (currentIndex + 1) % testimonialCards.length;
    showTestimonial(currentIndex);
  }, 5000);
}

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    currentIndex = index;
    showTestimonial(currentIndex);
  });
});

/* ================= FOOTER : ANNÉE AUTOMATIQUE ================= */

const yearElement = document.getElementById("current-year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* ================= CHIFFRES CLÉS : COMPTEUR ================= */

const counters = document.querySelectorAll('.stat-number');
const statsSection = document.querySelector('.stats-section');

if (counters.length > 0 && statsSection) {
  const animateCounters = () => {
    counters.forEach(counter => {
      const target = +counter.dataset.target;
      let count = 0;
      const speed = 60;

      const updateCount = () => {
        const increment = target / speed;
        if (count < target) {
          count += increment;
          counter.innerText = Math.ceil(count);
          setTimeout(updateCount, 30);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  };

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      animateCounters();
      observer.disconnect();
    }
  }, { threshold: 0.5 });

  observer.observe(statsSection);
}

/* ================= FILTRE PROJETS ================= */

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {

    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const filter = button.dataset.filter;

    projectCards.forEach(card => {
      card.style.display =
        filter === 'all' || card.dataset.category === filter
          ? 'block'
          : 'none';
    });
  });
});





/* ==========================
   CONTACT FORM JS
========================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Merci 🙏 Votre message a bien été envoyé !");
    contactForm.reset();
  });
}








/* ==========================
   FAQ ACCORDION
========================== */
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');

  question.addEventListener('click', () => {

    // Fermer les autres
    faqItems.forEach(i => {
      if (i !== item) i.classList.remove('active');
    });

    // Ouvrir / fermer l'actuel
    item.classList.toggle('active');
  });
});
