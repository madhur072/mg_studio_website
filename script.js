const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

// WhatsApp configuration: replace the placeholder with the full international number,
// country code first, digits only (for example: "919876543210").
const WHATSAPP_NUMBER = "919699057978";

const isValidWhatsAppNumber = number => /^\d{8,15}$/.test(number);

const buildEnquiryMessage = data => [
    "Hello MG Studio! I'd like to discuss a website project.",
    `Name: ${data.get("name") || "Not provided"}`,
    `Business: ${data.get("business") || "Not provided"}`,
    `Service: ${data.get("project") || "Not provided"}`,
    `Budget: ${data.get("budget") || "Not specified"}`,
    `Timeline: ${data.get("timeline") || "Not specified"}`,
    `Details: ${data.get("message") || "Not provided"}`
  ].join("\n");

const buildWhatsAppUrl = (number, data) =>
  `https://wa.me/${number}?text=${encodeURIComponent(buildEnquiryMessage(data))}`;

menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
const sectionLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
const observedSections = sectionLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);
const setCurrentNavLink = id => {
  sectionLinks.forEach(link => {
    const current = link.getAttribute('href') === `#${id}`;
    link.classList.toggle('is-active', current);
    if (current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
};
sectionLinks.forEach(link => link.addEventListener('click', () => {
  const targetId = link.getAttribute('href').slice(1);
  setCurrentNavLink(targetId);
}));
if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(entries => {
    const visibleSection = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visibleSection) setCurrentNavLink(visibleSection.target.id);
  }, { rootMargin: '-18% 0px -62% 0px', threshold: [0, 0.1, 0.35, 0.6] });
  observedSections.forEach(section => navObserver.observe(section));
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Optional contact helpers and concept previews.
const copyEmail = document.querySelector(".copy-email");
let copyResetTimer;
copyEmail?.addEventListener("click", async () => {
  window.clearTimeout(copyResetTimer);
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText("madhur0723@gmail.com");
    } else {
      const temporaryInput = document.createElement("textarea");
      temporaryInput.value = "madhur0723@gmail.com";
      temporaryInput.setAttribute("readonly", "");
      temporaryInput.style.cssText = "position:fixed;opacity:0;pointer-events:none";
      document.body.append(temporaryInput);
      temporaryInput.select();
      const copied = document.execCommand("copy");
      temporaryInput.remove();
      if (!copied) throw new Error("Clipboard copy failed");
    }
    copyEmail.innerHTML = '<span class="copy-icon" aria-hidden="true"><svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#10B981"/><path d="M4.8 8.2l2.1 2.1 4.5-5" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>Copied!</span>';
    copyEmail.classList.add("is-copied");
  } catch {
    copyEmail.innerHTML = '<span>Could not copy</span>';
    copyEmail.classList.remove("is-copied");
  }
  copyResetTimer = window.setTimeout(() => {
    copyEmail.innerHTML = '<span class="copy-icon" aria-hidden="true"><svg viewBox="0 0 16 16"><rect x="5" y="5" width="8" height="8" rx="2"/><path d="M3 10.5V4a2 2 0 0 1 2-2h6.5"/></svg></span><span>Copy email</span>';
    copyEmail.classList.remove("is-copied");
  }, 2000);
});

document.querySelector(".refresh-toggle")?.addEventListener("click", event => {
  const button = event.currentTarget;
  const after = button.getAttribute("aria-pressed") !== "true";
  button.setAttribute("aria-pressed", String(after));
  button.textContent = after ? "VIEW BEFORE" : "VIEW AFTER";
  document.querySelector(".refresh-preview")?.classList.toggle("show-after", after);
});

const previewDialog = document.querySelector(".preview-modal");
const conceptDescriptions = {
  "Restaurant website concept": "The Daily Table: a welcoming restaurant concept with a seasonal menu, guest rating, and table reservation prompt.",
  "Clinic website concept": "Nova: a calm clinic experience with care information, appointment availability, and a simple booking prompt."
};
document.querySelectorAll(".work-card").forEach(card => {
  const title = card.querySelector(".work-meta h3")?.textContent.trim();
  if (!conceptDescriptions[title] || card.querySelector(".preview-open")) return;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "preview-open";
  button.textContent = "QUICK PREVIEW ↗";
  button.dataset.preview = conceptDescriptions[title];
  card.querySelector(".work-meta").append(button);
});
document.querySelectorAll(".preview-open").forEach(button => button.addEventListener("click", () => {
  const modalCopy = document.querySelector(".modal-copy");
  if (modalCopy) modalCopy.textContent = button.dataset.preview;
  previewDialog?.showModal();
}));
document.querySelectorAll(".modal-close, .modal-done").forEach(button => button.addEventListener("click", () => previewDialog?.close()));
previewDialog?.addEventListener("click", event => {
  if (event.target === previewDialog) previewDialog.close();
});

const restaurantGallery = document.querySelector(".restaurant-gallery");
if (restaurantGallery) {
  const slides = [...restaurantGallery.querySelectorAll(".restaurant-section")];
  const dots = [...restaurantGallery.querySelectorAll(".restaurant-carousel-dots button")];
  const previousButton = restaurantGallery.querySelector(".restaurant-carousel-prev");
  const nextButton = restaurantGallery.querySelector(".restaurant-carousel-next");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let currentSlide = 0;
  let autoPlayTimer;

  const showRestaurantSlide = index => {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === currentSlide;
      slide.hidden = !active;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === currentSlide;
      dot.classList.toggle("is-active", active);
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  };

  const startAutoPlay = () => {
    window.clearInterval(autoPlayTimer);
    if (!reducedMotion.matches) {
      autoPlayTimer = window.setInterval(() => showRestaurantSlide(currentSlide + 1), 3600);
    }
  };

  previousButton?.addEventListener("click", () => {
    showRestaurantSlide(currentSlide - 1);
    startAutoPlay();
  });
  nextButton?.addEventListener("click", () => {
    showRestaurantSlide(currentSlide + 1);
    startAutoPlay();
  });
  dots.forEach((dot, index) => dot.addEventListener("click", () => {
    showRestaurantSlide(index);
    startAutoPlay();
  }));
  restaurantGallery.addEventListener("mouseenter", () => window.clearInterval(autoPlayTimer));
  restaurantGallery.addEventListener("mouseleave", startAutoPlay);
  restaurantGallery.addEventListener("focusin", () => window.clearInterval(autoPlayTimer));
  restaurantGallery.addEventListener("focusout", startAutoPlay);
  reducedMotion.addEventListener?.("change", startAutoPlay);

  showRestaurantSlide(0);
  startAutoPlay();
}

document.querySelectorAll(".contact-form select").forEach(select => {
  const syncSelection = () => select.classList.toggle("has-selection", Boolean(select.value));
  select.addEventListener("change", syncSelection);
  syncSelection();
});

const projectValue = document.querySelector('input[name="project"]');
const pillMatrix = document.querySelector(".service-pills");
const pillHighlight = pillMatrix?.querySelector(".pill-highlight");
const servicePills = [...document.querySelectorAll(".service-pill")];
const placePillHighlight = () => {
  const activePill = pillMatrix?.querySelector('.service-pill[aria-pressed="true"]');
  if (!activePill || !pillHighlight) return;
  pillHighlight.style.width = `${activePill.offsetWidth}px`;
  pillHighlight.style.height = `${activePill.offsetHeight}px`;
  pillHighlight.style.transform = `translate(${activePill.offsetLeft}px, ${activePill.offsetTop}px)`;
  pillMatrix.classList.add("has-highlight");
};
servicePills.forEach(pill => {
  pill.addEventListener("click", () => {
    servicePills.forEach(option => option.setAttribute("aria-pressed", "false"));
    pill.setAttribute("aria-pressed", "true");
    if (projectValue) projectValue.value = pill.querySelector(".pill-label")?.textContent.trim() || pill.textContent.trim();
    placePillHighlight();
    updateBriefMeter();
  });
});
placePillHighlight();
if (pillMatrix && "ResizeObserver" in window) new ResizeObserver(placePillHighlight).observe(pillMatrix);
else window.addEventListener("resize", placePillHighlight);

const briefCount = document.getElementById("briefCount");
const briefProgress = document.getElementById("briefProgress");
const briefHelper = document.getElementById("briefHelper");
const characterCount = document.getElementById("messageCount");
const messageField = document.querySelector('#contactForm textarea[name="message"]');
const previewToggle = document.querySelector(".preview-toggle");
const previewPanel = document.getElementById("messagePreview");
const previewText = document.getElementById("messagePreviewText");
const submitButton = document.querySelector(".submit-button");
const updateBriefMeter = () => {
  const form = document.getElementById("contactForm");
  if (!form || !briefProgress || !briefCount) return;
  const data = new FormData(form);
  const complete = {
    name: Boolean(String(data.get("name") || "").trim()),
    business: Boolean(String(data.get("business") || "").trim()),
    "budget-timing": Boolean(data.get("budget") || data.get("timeline")),
    message: Boolean(String(data.get("message") || "").trim())
  };
  const total = Object.values(complete).filter(Boolean).length;
  briefCount.textContent = String(total);
  briefProgress.setAttribute("aria-valuenow", String(total));
  briefProgress.style.setProperty("--brief-progress", `${(total / 4) * 100}%`);
  if (briefHelper) briefHelper.textContent = total === 4 ? "Brief ready to send" : "Brief completion";
  submitButton?.classList.toggle("is-ready", total === 4);
  Object.entries(complete).forEach(([key, filled]) => {
    document.querySelector(`[data-brief-check="${key}"]`)?.classList.toggle("is-complete", filled);
  });
  if (previewText) previewText.textContent = buildEnquiryMessage(data);
};
document.querySelectorAll('#contactForm input[name="name"], #contactForm input[name="business"], #contactForm select').forEach(field => {
  field.addEventListener("input", updateBriefMeter);
  field.addEventListener("change", updateBriefMeter);
});
messageField?.addEventListener("input", () => {
  if (characterCount) characterCount.textContent = `${[...messageField.value].length} characters`;
  updateBriefMeter();
});

previewToggle?.addEventListener("click", () => {
  const open = previewToggle.getAttribute("aria-expanded") !== "true";
  previewToggle.setAttribute("aria-expanded", String(open));
  previewToggle.lastElementChild.textContent = open ? "↑" : "↓";
  previewPanel?.classList.toggle("is-open", open);
  previewPanel?.setAttribute("aria-hidden", String(!open));
});
updateBriefMeter();

const contactForm = document.getElementById("contactForm");
document.querySelector(".email-fallback")?.addEventListener("click", () => {
  const data = new FormData(contactForm);
  const subject = `Website enquiry from ${data.get("name") || "a new contact"}`;
  const body = [
    "Hello MG Studio! I'd like to discuss a website project.",
    `Name: ${data.get("name") || "Not provided"}`,
    `Business: ${data.get("business") || "Not provided"}`,
    `Project: ${data.get("project") || "Not provided"}`,
    `Budget: ${data.get("budget") || "Not specified"}`,
    `Timeline: ${data.get("timeline") || "Not specified"}`,
    `Details: ${data.get("message") || "Not provided"}`
  ].join("\n");
  window.location.href = `mailto:madhur0723@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

contactForm?.addEventListener("submit", event => {
  event.preventDefault();
  const whatsappNumber = WHATSAPP_NUMBER.trim();
  if (!isValidWhatsAppNumber(whatsappNumber)) {
    const formNote = document.querySelector(".form-note");
    if (formNote) {
      formNote.textContent = "WhatsApp is not configured yet. Replace the 91XXXXXXXXXX placeholder in script.js with your full international WhatsApp number (country code and digits only).";
    }
    return;
  }
  const data = new FormData(event.currentTarget);
  window.location.href = buildWhatsAppUrl(whatsappNumber, data);
});

if (typeof navigator.modelContext?.registerTool === "function") {
  navigator.modelContext.registerTool({
    name: "get_mg_studio_services",
    description: "Get MG Studio's web design and development services, starting prices and delivery options.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false
    },
    execute: async () => ({
      content: [{
        type: "text",
        text: JSON.stringify({
          studio: "MG Studio",
          location: "India",
          services: [
            "Business websites",
            "Responsive design",
            "Landing pages",
            "Website refreshes"
          ],
          startingPrices: {
            launch: "₹4,999",
            grow: "₹9,999",
            custom: "Contact MG Studio"
          },
          contact: "madhur0723@gmail.com"
        })
      }]
    })
  });
}


// Animate the process steps and timeline as the section enters the viewport.
const processTrack = document.querySelector("[data-process]");
const processSteps = [...document.querySelectorAll(".process-step")];
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
if (processTrack && processSteps.length && "IntersectionObserver" in window && !motionPreference.matches) {
  processTrack.classList.add("process-motion");
  processTrack.style.setProperty("--process-progress", "0%");
  processSteps.forEach((step, index) => step.style.setProperty("--step-index", index));
  let furthestStep = 0;
  const processObserver = new IntersectionObserver(entries => {
    const entering = entries.filter(entry => entry.isIntersecting);
    if (!entering.length) return;
    entering.forEach(entry => entry.target.classList.add("is-visible"));
    const activeEntry = entering.reduce((best, entry) => entry.intersectionRatio > best.intersectionRatio ? entry : best);
    processSteps.forEach(step => step.classList.toggle("is-active", step === activeEntry.target));
    furthestStep = Math.max(furthestStep, ...entering.map(entry => processSteps.indexOf(entry.target)));
    processTrack.style.setProperty("--process-progress", `${(furthestStep / (processSteps.length - 1)) * 100}%`);
  }, { threshold: [0.25, 0.4, 0.65], rootMargin: "0px 0px -8% 0px" });
  processSteps.forEach(step => processObserver.observe(step));
}

// Reveal page sections as they enter the viewport; fall back to visible content when unsupported.
const revealItems = document.querySelectorAll(".intro, .services, .work, .process, .pricing, .contact, .trust-strip, .service-card, .work-card, .price-card");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealItems.forEach(item => item.classList.add("reveal-on-scroll"));
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach(item => revealObserver.observe(item));
}
