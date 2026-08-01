const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const yearEl = document.querySelector("#year");

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

function setHeaderState() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

function closeMenu() {
  if (!navToggle || !navMenu || !header) return;
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "메뉴 열기");
  navMenu.classList.remove("is-open");
  header.classList.remove("menu-open");
  document.body.style.overflow = "";
}

function openMenu() {
  if (!navToggle || !navMenu || !header) return;
  navToggle.setAttribute("aria-expanded", "true");
  navToggle.setAttribute("aria-label", "메뉴 닫기");
  navMenu.classList.add("is-open");
  header.classList.add("menu-open");
  document.body.style.overflow = "hidden";
}

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    if (expanded) closeMenu();
    else openMenu();
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();

const projectCards = document.querySelectorAll(".project-card");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
  );

  projectCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 90}ms`;
    observer.observe(card);
  });
} else {
  projectCards.forEach((card) => card.classList.add("is-visible"));
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function clearInvalid(formEl) {
  formEl.querySelectorAll(".is-invalid").forEach((el) => {
    el.classList.remove("is-invalid");
  });
}

if (form && formStatus) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearInvalid(form);
    formStatus.textContent = "";
    formStatus.classList.remove("is-error");

    const name = form.elements.namedItem("name");
    const email = form.elements.namedItem("email");
    const message = form.elements.namedItem("message");

    const nameValue = name && "value" in name ? String(name.value).trim() : "";
    const emailValue = email && "value" in email ? String(email.value).trim() : "";
    const messageValue =
      message && "value" in message ? String(message.value).trim() : "";

    let hasError = false;

    if (!nameValue && name) {
      name.classList.add("is-invalid");
      hasError = true;
    }
    if ((!emailValue || !isValidEmail(emailValue)) && email) {
      email.classList.add("is-invalid");
      hasError = true;
    }
    if (!messageValue && message) {
      message.classList.add("is-invalid");
      hasError = true;
    }

    if (hasError) {
      formStatus.textContent = "필수 항목을 확인해 주세요.";
      formStatus.classList.add("is-error");
      return;
    }

    formStatus.textContent = "메시지가 준비되었습니다. 곧 연락드릴게요.";
    form.reset();
  });
}

window.addEventListener("resize", () => {
  if (window.innerWidth > 720) closeMenu();
});
