/* =====================================================
   STARBIEN PSP – main.js
   ===================================================== */

/* DATOS DE CONTACTO
   Dirección, horario y correo también están escritos en index.html
   (texto visible y datos estructurados para Google): mantenerlos iguales. */
const CONFIG = {
  email: "contacto@pspstarbien.com.co",
  // Redes sociales: pegar la URL para que aparezca el ícono en el footer
  socials: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },
};

/* =====================================================
   TEXTOS ES / EN
   ===================================================== */
const translations = {
  es: {
    nav_home: "Inicio",
    nav_about: "Nosotros",
    nav_services: "Servicios",
    nav_values: "Valores",
    nav_contact: "Contacto",
    hero_kicker: "Programa de Soporte a Pacientes en Bogotá",
    hero_title: "Tu tratamiento,",
    hero_subtitle: "Transformamos la experiencia frente a terapias complejas en un camino seguro y acompañado.",
    hero_cta1: "Quiero acompañamiento",
    hero_cta2: "Conoce el programa",
    pillar1_title: "Acompañamiento",
    pillar1_text: "Un equipo humano a tu lado en cada etapa.",
    pillar2_title: "Educación continua",
    pillar2_text: "Entiende tu terapia y toma el control.",
    pillar3_title: "Gestión de barreras",
    pillar3_text: "Te ayudamos a que nada frene tu tratamiento.",
    pillar4_title: "Resultados medibles",
    pillar4_text: "Adherencia que se traduce en bienestar real.",
    about_tag: "Quiénes somos",
    about_title: "Salud con rostro humano",
    mission_title: "Misión",
    mission_text:
      "Humanizar el acceso y la adherencia en salud, transformando la experiencia del paciente frente a terapias complejas en un <strong>camino seguro y acompañado</strong>. Conectamos el tratamiento con el <strong>bienestar real</strong> mediante educación continua, gestión de barreras y un equipo <strong>humano</strong> excepcional, asegurando que cada persona retome el control de su vida bajo los más altos estándares éticos y operativos.",
    vision_title: "Visión",
    vision_text:
      "En 2030, seremos el programa referente en la generación de <strong>valor en salud</strong>, asegurando la adherencia terapéutica mediante un modelo medible que <strong>potencia los resultados clínicos</strong> y transforma la calidad de vida de los pacientes y sus familias.",
    services_tag: "Qué hacemos",
    services_title: "Nuestros servicios",
    services_desc: "Un programa integral para que pacientes y familias vivan su tratamiento con seguridad y confianza.",
    srv1_title: "Acompañamiento al paciente",
    srv1_short: "Seguimiento cercano y personalizado durante todo el tratamiento.",
    srv2_title: "Adherencia terapéutica",
    srv2_short: "Estrategias para que la terapia se cumpla a tiempo y de forma correcta.",
    srv3_title: "Educación continua",
    srv3_short: "Formación para pacientes, cuidadores y familias sobre su condición.",
    srv4_title: "Gestión de barreras de acceso",
    srv4_short: "Orientación en trámites, autorizaciones y entrega oportuna de medicamentos.",
    srv5_title: "Medición de resultados",
    srv5_short: "Indicadores que demuestran el valor en salud generado.",
    srv6_title: "Apoyo a la familia",
    srv6_short: "Acompañamos también a quienes cuidan, porque el bienestar es compartido.",
    view_more: "Ver más",
    modal_cta: "Solicitar información",
    process_tag: "Paso a paso",
    process_title: "Así te acompañamos",
    step1_title: "Ingreso",
    step1_text: "Te damos la bienvenida al programa y conocemos tu historia.",
    step2_title: "Valoración",
    step2_text: "Identificamos tus necesidades y posibles barreras.",
    step3_title: "Acompañamiento",
    step3_text: "Educación, gestión y contacto permanente con tu equipo.",
    step4_title: "Seguimiento",
    step4_text: "Medimos tu adherencia y celebramos cada avance.",
    values_tag: "Lo que nos mueve",
    values_title: "Valores institucionales",
    val1: "Empatía y Humanización",
    val2: "Compromiso con la Adherencia",
    val3: "Integridad y Transparencia Ética",
    val4: "Excelencia y Rigor Técnico",
    val5: "Innovación y Orientación a Resultados",
    cta_title: "No tienes que recorrer este camino solo.",
    cta_text: "Escríbenos y un integrante de nuestro equipo te contactará.",
    cta_btn: "Escríbenos",
    contact_tag: "Contáctanos",
    contact_title: "Estamos para ayudarte",
    contact_desc: "Si eres paciente, familiar, profesional de la salud o aliado, déjanos tu mensaje.",
    hours_week: "Lunes a viernes",
    hours_sat: "Sábado",
    hours_sun: "Domingo",
    hours_closed: "Cerrado",
    map_btn: "Cómo llegar",
    form_name: "Nombre completo",
    form_phone: "Teléfono",
    form_email: "Correo electrónico",
    form_profile: "Soy",
    opt_patient: "Paciente",
    opt_family: "Familiar / cuidador",
    opt_pro: "Profesional de la salud",
    opt_partner: "Aliado / empresa",
    form_message: "Mensaje",
    form_consent: "Autorizo el tratamiento de mis datos personales conforme a la Ley 1581 de 2012.",
    form_send: "Abrir mi correo",
    form_error: "Por favor completa los campos obligatorios y acepta el tratamiento de datos.",
    form_ok: "¡Gracias! Se abrirá tu correo para enviar el mensaje.",
    footer_sub: "Programa de Soporte a Pacientes P.S.P.",
    footer_links: "Enlaces",
    footer_credit: "Desarrollado por",
    footer_rights: "Todos los derechos reservados",
    hero_end: "acompañado",
    hero_steps: "paso a paso.",
  },
  en: {
    nav_home: "Home",
    nav_about: "About us",
    nav_services: "Services",
    nav_values: "Values",
    nav_contact: "Contact",
    hero_kicker: "Patient Support Program in Bogotá",
    hero_title: "Your treatment,",
    hero_subtitle: "We turn the experience of complex therapies into a safe, supported journey.",
    hero_cta1: "I want support",
    hero_cta2: "Discover the program",
    pillar1_title: "Support",
    pillar1_text: "A caring team by your side at every stage.",
    pillar2_title: "Ongoing education",
    pillar2_text: "Understand your therapy and take control.",
    pillar3_title: "Barrier management",
    pillar3_text: "We help make sure nothing stops your treatment.",
    pillar4_title: "Measurable results",
    pillar4_text: "Adherence that becomes real well-being.",
    about_tag: "Who we are",
    about_title: "Healthcare with a human face",
    mission_title: "Mission",
    mission_text:
      "To humanize access and adherence in healthcare, transforming the patient's experience with complex therapies into a <strong>safe and supported journey</strong>. We connect treatment with <strong>real well-being</strong> through ongoing education, barrier management and an exceptional <strong>human</strong> team, ensuring each person regains control of their life under the highest ethical and operational standards.",
    vision_title: "Vision",
    vision_text:
      "By 2030, we will be the benchmark program in generating <strong>value in healthcare</strong>, ensuring therapeutic adherence through a measurable model that <strong>boosts clinical outcomes</strong> and transforms the quality of life of patients and their families.",
    services_tag: "What we do",
    services_title: "Our services",
    services_desc: "A comprehensive program so patients and families can go through treatment with safety and confidence.",
    srv1_title: "Patient support",
    srv1_short: "Close, personalized follow-up throughout the treatment.",
    srv2_title: "Therapeutic adherence",
    srv2_short: "Strategies so therapy is taken on time and correctly.",
    srv3_title: "Ongoing education",
    srv3_short: "Training for patients, caregivers and families about their condition.",
    srv4_title: "Access barrier management",
    srv4_short: "Guidance on paperwork, authorizations and timely medication delivery.",
    srv5_title: "Outcome measurement",
    srv5_short: "Indicators that show the value in health we create.",
    srv6_title: "Family support",
    srv6_short: "We also support those who care, because well-being is shared.",
    view_more: "Learn more",
    modal_cta: "Request information",
    process_tag: "Step by step",
    process_title: "How we support you",
    step1_title: "Enrollment",
    step1_text: "We welcome you to the program and get to know your story.",
    step2_title: "Assessment",
    step2_text: "We identify your needs and possible barriers.",
    step3_title: "Support",
    step3_text: "Education, management and ongoing contact with your team.",
    step4_title: "Follow-up",
    step4_text: "We measure your adherence and celebrate every step forward.",
    values_tag: "What drives us",
    values_title: "Institutional values",
    val1: "Empathy and Humanization",
    val2: "Commitment to Adherence",
    val3: "Integrity and Ethical Transparency",
    val4: "Excellence and Technical Rigor",
    val5: "Innovation and Results Orientation",
    cta_title: "You don't have to walk this path alone.",
    cta_text: "Write to us and a member of our team will contact you.",
    cta_btn: "Write to us",
    contact_tag: "Contact us",
    contact_title: "We are here to help",
    contact_desc: "Whether you are a patient, family member, healthcare professional or partner, leave us a message.",
    hours_week: "Monday to Friday",
    hours_sat: "Saturday",
    hours_sun: "Sunday",
    hours_closed: "Closed",
    map_btn: "Get directions",
    form_name: "Full name",
    form_phone: "Phone",
    form_email: "Email",
    form_profile: "I am",
    opt_patient: "Patient",
    opt_family: "Family member / caregiver",
    opt_pro: "Healthcare professional",
    opt_partner: "Partner / company",
    form_message: "Message",
    form_consent: "I authorize the processing of my personal data in accordance with Law 1581 of 2012.",
    form_send: "Open email app",
    form_error: "Please fill in the required fields and accept the data policy.",
    form_ok: "Thank you! Your email app will open to send the message.",
    footer_sub: "Patient Support Program P.S.P.",
    footer_links: "Links",
    footer_credit: "Developed by",
    footer_rights: "All rights reserved",
    hero_end: "supported",
    hero_steps: "step by step.",
  },
};

/* Detalle de cada servicio para el modal */
const servicesInfo = {
  acompanamiento: {
    icon: "fa-user-nurse",
    es: "Un profesional de referencia acompaña al paciente desde su ingreso: llamadas de seguimiento, resolución de dudas y orientación oportuna en cada etapa del tratamiento.",
    en: "A reference professional supports the patient from enrollment: follow-up calls, answers to questions and timely guidance at every stage of treatment.",
  },
  adherencia: {
    icon: "fa-pills",
    es: "Recordatorios, planes personalizados y monitoreo constante para que la terapia se reciba y administre a tiempo, reduciendo interrupciones y mejorando los resultados clínicos.",
    en: "Reminders, personalized plans and constant monitoring so therapy is received and taken on time, reducing interruptions and improving clinical outcomes.",
  },
  educacion: {
    icon: "fa-chalkboard-user",
    es: "Contenidos y sesiones educativas sobre la enfermedad, el medicamento, sus cuidados y hábitos saludables, adaptados a cada paciente y a su red de apoyo.",
    en: "Educational content and sessions about the condition, the medication, its care and healthy habits, tailored to each patient and their support network.",
  },
  barreras: {
    icon: "fa-file-circle-check",
    es: "Identificamos y gestionamos las barreras administrativas, geográficas o económicas que pueden retrasar el tratamiento: autorizaciones, trámites y coordinación de entregas.",
    en: "We identify and manage administrative, geographic or financial barriers that may delay treatment: authorizations, paperwork and delivery coordination.",
  },
  resultados: {
    icon: "fa-chart-pie",
    es: "Un modelo medible con indicadores de adherencia, satisfacción y calidad de vida que permite demostrar el valor en salud y mejorar continuamente el programa.",
    en: "A measurable model with adherence, satisfaction and quality-of-life indicators that demonstrates value in health and continuously improves the program.",
  },
  familia: {
    icon: "fa-people-roof",
    es: "Orientación y contención para cuidadores y familiares, porque un entorno informado y fortalecido es clave para el bienestar del paciente.",
    en: "Guidance and support for caregivers and relatives, because an informed and strengthened environment is key to the patient's well-being.",
  },
};

document.addEventListener("DOMContentLoaded", () => {
  let lang = localStorage.getItem("psp-lang") || "es";
  const t = (key) => translations[lang][key] ?? translations.es[key] ?? "";

  /* ---------- Redes sociales (solo las que tengan URL) ---------- */
  const socials = document.getElementById("socials");
  const socialIcons = { facebook: "fa-facebook-f", instagram: "fa-instagram", linkedin: "fa-linkedin-in" };
  Object.entries(CONFIG.socials).forEach(([name, url]) => {
    if (!url) return;
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("aria-label", name);
    a.innerHTML = `<i class="fa-brands ${socialIcons[name]}"></i>`;
    socials.appendChild(a);
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Header: sombra al hacer scroll + botón arriba ---------- */
  const header = document.getElementById("header");
  const backToTop = document.getElementById("backToTop");

  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
    backToTop.classList.toggle("show", window.scrollY > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "auto" }));

  /* ---------- Menú móvil ---------- */
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("nav");

  hamburger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    hamburger.classList.toggle("active", open);
    hamburger.setAttribute("aria-expanded", open);
  });

  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      hamburger.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
    })
  );

  /* ---------- Link activo según la sección visible ---------- */
  const navLinks = document.querySelectorAll(".nav-link");
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((l) =>
          l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`)
        );
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  document.querySelectorAll("section[id]").forEach((s) => sectionObserver.observe(s));

  /* ---------- Animación al aparecer (reveal) ---------- */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("pending");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.classList.add("pending");
    revealObserver.observe(el);
  });

  /* ---------- Modal de servicios ---------- */
  const modal = document.getElementById("serviceModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDescription");
  const modalIcon = document.getElementById("modalIcon");

  document.querySelectorAll(".service-card .btn-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".service-card");
      const info = card && servicesInfo[card.dataset.service];
      if (!info) return;

      modalTitle.textContent = card.querySelector("h3").textContent;
      modalDesc.textContent = info[lang];
      modalIcon.innerHTML = `<i class="fa-solid ${info.icon}"></i>`;
      modal.trigger = btn; modal.classList.add("show"); modal.querySelector(".close-modal").focus();
    });
  });

  const closeModal = () => {
    if (!modal.classList.contains("show")) return;
    modal.classList.remove("show");
    modal.trigger?.focus({ preventScroll: true });
  };
  modal.addEventListener("keydown", e => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    const close = modal.querySelector(".close-modal");
    (document.activeElement === close ? modal.querySelector(".modal-cta") : close).focus();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      hamburger.click();
      hamburger.focus();
    }
  });
  modal.querySelector(".close-modal").addEventListener("click", closeModal);
  modal.querySelector(".modal-cta").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => e.target === modal && closeModal());
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeModal());

  /* ---------- Idioma ES / EN ---------- */
  const langLabel = document.getElementById("langLabel");

  function renderTexts() {
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = t(el.dataset.i18n);
      if (!value) return;
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = value;
      else el.textContent = value;
    });
    document.documentElement.lang = lang === "es" ? "es-CO" : "en";
    langLabel.textContent = lang === "es" ? "EN" : "ES";
  }

  function changeLanguage(newLang) {
    lang = newLang;
    localStorage.setItem("psp-lang", lang);
    const els = document.querySelectorAll("[data-i18n]");
    els.forEach((el) => el.classList.add("fade-out"));
    setTimeout(() => {
      renderTexts();
      els.forEach((el) => el.classList.remove("fade-out"));
    }, 250);
  }

  document.getElementById("langToggle").addEventListener("click", () =>
    changeLanguage(lang === "es" ? "en" : "es")
  );

  /* ---------- Modo oscuro ---------- */
  const themeBtn = document.getElementById("themeToggle");

  function setTheme(dark) {
    document.body.classList.toggle("dark-mode", dark);
    themeBtn.innerHTML = `<i class="fa-solid ${dark ? "fa-sun" : "fa-moon"}"></i>`;
    localStorage.setItem("psp-theme", dark ? "dark" : "light");
  }

  themeBtn.addEventListener("click", () =>
    setTheme(!document.body.classList.contains("dark-mode"))
  );
  setTheme(localStorage.getItem("psp-theme") === "dark");

  /* ---------- Formulario de contacto ---------- */
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll("[required]").forEach((field) => {
      const ok = field.type === "checkbox" ? field.checked : field.checkValidity() && field.value.trim();
      field.classList.toggle("invalid", !ok);
      if (!ok) valid = false;
    });

    if (!valid) {
      status.textContent = t("form_error");
      status.className = "form-status error";
      return;
    }

    const data = new FormData(form);
    const body = [
      `Nombre: ${data.get("nombre")}`,
      `Teléfono: ${data.get("telefono") || "-"}`,
      `Correo: ${data.get("email")}`,
      `Perfil: ${data.get("perfil")}`,
      "",
      data.get("mensaje"),
    ].join("\n");

    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(
      "Contacto web PSP Starbien"
    )}&body=${encodeURIComponent(body)}`;

    status.textContent = t("form_ok");
    status.className = "form-status ok";
  });

  /* ---------- Inicio ---------- */
  renderTexts();
});
