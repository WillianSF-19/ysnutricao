const siteHeader = document.querySelector(".site-header");
const toggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
const yearTarget = document.querySelector("[data-year]");
const form = document.querySelector(".form");
const photoButton = document.querySelector("[data-photo-open]");
const photoModal = document.querySelector("[data-photo-modal]");
const headerLogo = document.querySelector(".site-header .logo");
const revealElements = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let lastFocusedElement = null;


const syncBodyOverflow = () => {
    const shouldLock =
        document.body.classList.contains("menu-open") || document.body.classList.contains("photo-modal-open");
    document.body.style.overflow = shouldLock ? "hidden" : "";
};


if (yearTarget) {
    yearTarget.textContent = new Date().getFullYear();
}


if (toggle && menu) {
    const setBodyState = (isOpen) => {
        toggle.setAttribute("aria-expanded", String(isOpen));
        document.body.classList.toggle("menu-open", isOpen);
        syncBodyOverflow();
    };

    toggle.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("open");
        setBodyState(isOpen);
    });

    menu.querySelectorAll("a").forEach((link) =>
        link.addEventListener("click", () => {
            menu.classList.remove("open");
            setBodyState(false);
        }),
    );
}


if (headerLogo) {
    headerLogo.addEventListener("click", (event) => {
        event.preventDefault();
        if (menu && menu.classList.contains("open")) {
            menu.classList.remove("open");
            document.body.classList.remove("menu-open");
            syncBodyOverflow();
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}


document.querySelectorAll("[data-scroll]").forEach((button) => {
    button.addEventListener("click", () => {
        const target = document.querySelector(button.dataset.scroll);
        target?.scrollIntoView({ behavior: "smooth" });
    });
});


window.addEventListener("scroll", () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle("scrolled", window.scrollY > 40);
});


if (revealElements.length) {
    if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.2,
                rootMargin: "0px 0px -10% 0px",
            },
        );

        revealElements.forEach((element) => observer.observe(element));
    } else {
        revealElements.forEach((element) => element.classList.add("is-visible"));
    }

    prefersReducedMotion.addEventListener("change", () => {
        if (prefersReducedMotion.matches) {
            revealElements.forEach((element) => element.classList.add("is-visible"));
        }
    });
}


if (form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const formData = new FormData(form);
        const nome = formData.get("nome") || "";
        const selectObjetivo = form.querySelector("select[name='objetivo']");
        const objetivo =
            selectObjetivo && selectObjetivo.selectedIndex > 0
                ? selectObjetivo.options[selectObjetivo.selectedIndex].textContent
                : "";
        const mensagem = formData.get("mensagem") || "";
        const textoCru = [
            nome ? `Ola, Yasmin! Meu nome e ${nome}.` : "Ola, Yasmin!",
            objetivo ? `Objetivo principal: ${objetivo}.` : "",
            mensagem ? `Detalhes: ${mensagem}` : "",
        ]
            .filter(Boolean)
            .join("\n");
        const whatsappUrl = `https://wa.me/5521999990000?text=${encodeURIComponent(textoCru)}`;
        window.open(whatsappUrl, "_blank");
        const note = form.querySelector(".form-note");
        if (note) {
            note.textContent = "Abrimos o WhatsApp com seus dados. Caso nao apareca, clique no botao novamente.";
        }
    });
}


if (photoButton && photoModal) {
    const openPhotoModal = () => {
        lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        photoModal.classList.add("open");
        photoModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("photo-modal-open");
        syncBodyOverflow();
    };

    const closePhotoModal = () => {
        photoModal.classList.remove("open");
        photoModal.setAttribute("aria-hidden", "true");
        document.body.classList.remove("photo-modal-open");
        syncBodyOverflow();
        lastFocusedElement?.focus();
    };

    photoButton.addEventListener("click", openPhotoModal);

    photoModal.querySelectorAll("[data-photo-close]").forEach((element) => {
        element.addEventListener("click", closePhotoModal);
    });

    window.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && photoModal.classList.contains("open")) {
            closePhotoModal();
        }
    });
}
