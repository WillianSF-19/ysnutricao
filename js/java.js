(() => {
  "use strict";

  const CONFIG = {
    whatsappNumber: "5500000000000",
    whatsappGreeting: "Ola, Yasmin!",
    mobileMenuQuery: "(max-width: 900px)",
  };

  const html = document.documentElement;
  const body = document.body;
  const siteHeader = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".menu");
  const main = document.querySelector("main");
  const footer = document.querySelector(".rodape");
  const form = document.querySelector("[data-demo-form]");
  const photoButton = document.querySelector("[data-photo-open]");
  const photoModal = document.querySelector("[data-photo-modal]");
  const mainVideo = document.querySelector("[data-main-video]");
  const modalVideo = document.querySelector("[data-modal-video]");
  const yearTarget = document.querySelector("[data-year]");
  const revealElements = document.querySelectorAll(".reveal");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobileMenu = window.matchMedia(CONFIG.mobileMenuQuery);

  let lastFocusedElement = null;

  const getFocusableElements = (container) =>
    [...container.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])',
    )].filter((element) => !element.hidden && element.getClientRects().length > 0);

  const trapFocus = (event, container) => {
    if (event.key !== "Tab") return;

    const focusableElements = getFocusableElements(container);
    if (!focusableElements.length) {
      event.preventDefault();
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements.at(-1);

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  };

  const setPageInert = (isInert, exception) => {
    [siteHeader, main, footer].forEach((element) => {
      if (!element || element === exception) return;
      if (isInert) element.setAttribute("inert", "");
      else element.removeAttribute("inert");
    });
  };

  const syncBodyOverflow = () => {
    const shouldLock = body.classList.contains("menu-open") || body.classList.contains("photo-modal-open");
    body.style.overflow = shouldLock ? "hidden" : "";
  };

  const closeMenu = ({ restoreFocus = false } = {}) => {
    if (!menuToggle || !menu) return;

    menu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
    body.classList.remove("menu-open");
    setPageInert(false);
    syncBodyOverflow();
    if (restoreFocus) menuToggle.focus();
  };

  const openMenu = () => {
    if (!menuToggle || !menu || !mobileMenu.matches) return;

    menu.classList.add("open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Fechar menu");
    body.classList.add("menu-open");
    [main, footer].forEach((element) => element?.setAttribute("inert", ""));
    syncBodyOverflow();
    menu.querySelector("a")?.focus();
  };

  const initializeMenu = () => {
    if (!menuToggle || !menu) return;

    menuToggle.addEventListener("click", () => {
      if (menu.classList.contains("open")) closeMenu();
      else openMenu();
    });

    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (!menu.classList.contains("open")) return;
      if (event.key === "Escape") closeMenu({ restoreFocus: true });
      else trapFocus(event, siteHeader);
    });

    document.addEventListener("pointerdown", (event) => {
      if (!menu.classList.contains("open")) return;
      if (!siteHeader.contains(event.target)) closeMenu();
    });

    mobileMenu.addEventListener("change", () => closeMenu());
  };

  const initializeNavigation = () => {
    document.querySelector(".site-header .logo")?.addEventListener("click", () => closeMenu());

    document.querySelectorAll("[data-scroll]").forEach((button) => {
      button.addEventListener("click", () => {
        const target = document.querySelector(button.dataset.scroll);
        if (!target) return;
        target.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
        history.pushState(null, "", button.dataset.scroll);
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
        target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
      });
    });

    window.addEventListener("scroll", () => {
      siteHeader?.classList.toggle("scrolled", window.scrollY > 40);
    }, { passive: true });
  };

  const showAllRevealElements = () => {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  };

  const initializeReveal = () => {
    if (!revealElements.length) return;
    if (!("IntersectionObserver" in window) || reducedMotion.matches) {
      showAllRevealElements();
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.2, rootMargin: "0px 0px -10% 0px" });

    revealElements.forEach((element) => observer.observe(element));
    reducedMotion.addEventListener("change", () => {
      if (reducedMotion.matches) showAllRevealElements();
    });
  };

  const initializeForm = () => {
    if (!form) return;

    form.querySelectorAll("[disabled]").forEach((control) => control.removeAttribute("disabled"));
    const status = form.querySelector(".form-note");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const formData = new FormData(form);
      const name = String(formData.get("nome") || "").trim();
      const objectiveSelect = form.querySelector("select[name='objetivo']");
      const objective = objectiveSelect?.selectedIndex > 0
        ? objectiveSelect.options[objectiveSelect.selectedIndex].textContent
        : "";
      const message = String(formData.get("mensagem") || "").trim();
      const text = [
        name ? `${CONFIG.whatsappGreeting} Meu nome e ${name}.` : CONFIG.whatsappGreeting,
        objective ? `Objetivo principal: ${objective}.` : "",
        message ? `Detalhes: ${message}` : "",
      ].filter(Boolean).join("\n");
      const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
      const popup = window.open("", "_blank");

      if (!popup) {
        if (status) status.textContent = "O navegador bloqueou a nova aba. Permita pop-ups para testar o envio demonstrativo.";
        return;
      }

      popup.opener = null;
      popup.location.href = whatsappUrl;
      if (status) status.textContent = "O WhatsApp demonstrativo foi aberto em uma nova aba. Nenhuma mensagem foi enviada automaticamente.";
    });
  };

  const closePhotoModal = () => {
    if (!photoModal || photoModal.hidden) return;

    modalVideo?.pause();
    if (modalVideo) modalVideo.currentTime = 0;
    photoModal.classList.remove("open");
    photoModal.hidden = true;
    photoModal.setAttribute("inert", "");
    body.classList.remove("photo-modal-open");
    setPageInert(false);
    syncBodyOverflow();
    if (!reducedMotion.matches) mainVideo?.play().catch(() => {});
    lastFocusedElement?.focus();
  };

  const openPhotoModal = () => {
    if (!photoModal) return;

    lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    mainVideo?.pause();
    photoModal.hidden = false;
    photoModal.removeAttribute("inert");
    photoModal.classList.add("open");
    body.classList.add("photo-modal-open");
    setPageInert(true, photoModal);
    syncBodyOverflow();
    photoModal.querySelector("[data-photo-close]")?.focus();
    if (!reducedMotion.matches) modalVideo?.play().catch(() => {});
  };

  const initializeModal = () => {
    if (!photoButton || !photoModal) return;

    photoButton.addEventListener("click", openPhotoModal);
    photoModal.addEventListener("click", (event) => {
      if (event.target.closest("[data-photo-close]")) closePhotoModal();
    });
    photoModal.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closePhotoModal();
      else trapFocus(event, photoModal);
    });

    reducedMotion.addEventListener("change", () => {
      if (reducedMotion.matches) {
        mainVideo?.pause();
        modalVideo?.pause();
      }
    });

    if (reducedMotion.matches) mainVideo?.pause();
  };

  const initialize = () => {
    html.classList.add("js");
    initializeMenu();
    initializeNavigation();
    initializeReveal();
    initializeForm();
    initializeModal();
    if (!reducedMotion.matches) mainVideo?.play().catch(() => {});
    if (yearTarget) yearTarget.textContent = new Date().getFullYear();
  };

  initialize();
})();
