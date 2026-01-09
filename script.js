/*------------------------*/
/* INICIALIZAÇÃO DAS PARTÍCULAS */
particlesJS.load("particles-js", "particlesjs-config.json", function () {
  console.log("Particles loaded");
});

/*------------------------*/
/* LÓGICA DA SPLASH SCREEN (WELCOME) */
window.addEventListener("load", () => {
  const welcomeText = document.querySelector(".fade-in-text");
  const portfolio = document.getElementById("portfolio-content");
  const welcomeScreen = document.getElementById("welcome-screen");

  setTimeout(() => {
    if (welcomeText) welcomeText.classList.add("fade-out-text");

    setTimeout(() => {
      if (welcomeScreen) welcomeScreen.style.display = "none";
      if (portfolio) portfolio.classList.add("show-portfolio");
    }, 1000);
  }, 2000);
});

/*------------------------*/
/* CONFIGURAÇÃO DO MENU MOBILE */
class MobileNavbar {
  constructor(mobileMenu, navList, navLinks) {
    this.mobileMenu = document.querySelector(mobileMenu);
    this.navList = document.querySelector(navList);
    this.navLinks = document.querySelectorAll(navLinks);
    this.activeClass = "active";
    this.handleClick = this.handleClick.bind(this);
  }

  animateLinks() {
    this.navLinks.forEach((link, index) => {
      link.style.animation
        ? (link.style.animation = "")
        : (link.style.animation = `navLinkFade 0.5s ease forwards ${
            index / 7 + 0.3
          }s`);
    });
  }

  handleClick() {
    this.navList.classList.toggle(this.activeClass);
    this.mobileMenu.classList.toggle(this.activeClass);
    this.animateLinks();
  }

  addClickEvent() {
    this.mobileMenu.addEventListener("click", this.handleClick);
  }

  init() {
    if (this.mobileMenu) {
      this.addClickEvent();
    }
    return this;
  }
}

const mobileNavbar = new MobileNavbar(
  ".mobile-menu",
  ".nav-list",
  ".nav-list li"
);
mobileNavbar.init();

// Fecha o menu mobile ao clicar em um link
document.querySelectorAll(".nav-list a").forEach((link) => {
  link.addEventListener("click", () => {
    const navList = document.querySelector(".nav-list");
    const mobileMenu = document.querySelector(".mobile-menu");

    if (navList.classList.contains("active")) {
      navList.classList.remove("active");
      mobileMenu.classList.remove("active");
    }
  });
});

/*------------------------*/
/* LÓGICA DO EFEITO DE DIGITAÇÃO (TYPEWRITER) */
const textElement = document.getElementById("typewriter");
const phrases = ["Web Designer", "Front-End Developer"];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 150;

function type() {
  if (!textElement) return;
  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    textElement.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    typeSpeed = 100;
  } else {
    textElement.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    typeSpeed = 200;
  }

  if (!isDeleting && charIndex === currentPhrase.length) {
    isDeleting = true;
    typeSpeed = 2000;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typeSpeed = 500;
  }

  setTimeout(type, typeSpeed);
}

/*------------------------*/
/* LÓGICA UNIFICADA DE SCROLL (REVEAL) */
const scrollRevealOptions = {
  threshold: 0.15,
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    } else {
      entry.target.classList.remove("active");
    }
  });
}, scrollRevealOptions);

/* INICIALIZAÇÃO GERAL */
document.addEventListener("DOMContentLoaded", () => {
  // Inicia o Typewriter (com delay para a splash screen)
  setTimeout(type, 3500);

  // Seleciona todos os elementos para o efeito de scroll
  // Certifique-se de adicionar a classe 'scroll-reveal' no seu HTML nesses itens
  const elementsToReveal = document.querySelectorAll(
    ".scroll-reveal, .timeline-item, .card, .section-container"
  );

  elementsToReveal.forEach((el) => {
    // Adiciona a classe base caso não tenha no HTML
    el.classList.add("scroll-reveal");
    revealObserver.observe(el);
  });
});

/* LÓGICA DE ENVIO DO FORMULÁRIO SEM SAIR DA PÁGINA */
const contactForm = document.getElementById("contact-form");
const contactPopup = document.getElementById("contact-popup");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault(); // Impede a página de recarregar ou mudar

    const btn = document.getElementById("submit-btn");
    btn.innerHTML = "Processing...";
    btn.disabled = true;

    // Envia os dados via AJAX
    fetch("https://formsubmit.co/ajax/pedrovspereira11@outlook.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(Object.fromEntries(new FormData(contactForm))),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        contactPopup.style.display = "flex"; // Mostra o pop-up de sucesso
        contactForm.reset(); // Limpa o formulário
        btn.innerHTML = "Execute <i class='bx bx-play'></i>";
        btn.disabled = false;
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("System Error: Could not send message.");
        btn.innerHTML = "Execute <i class='bx bx-play'></i>";
        btn.disabled = false;
      });
  });
}

// Função para fechar o pop-up
function closePopup() {
  contactPopup.style.display = "none";
}
