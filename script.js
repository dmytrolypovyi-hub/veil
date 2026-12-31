const newsletterButton = document.querySelector(".newsletter-button");
const newsletterDialog = document.querySelector("#newsletter-dialog");
const newsletterClose = document.querySelector(".newsletter-close");
newsletterButton.addEventListener("click", (event) => {
    if (newsletterDialog.open ||
        newsletterButton.classList.contains("is-activating")) return;

    const touchActivation = event.pointerType === "touch" ||
        (event.detail > 0 &&
            window.matchMedia("(hover: none) and (pointer: coarse)").matches);
    const reduceMotion =
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!touchActivation || reduceMotion) {
        newsletterDialog.showModal();
        return;
    }

    newsletterButton.classList.add("is-activating");

    setTimeout(() => {
        newsletterDialog.showModal();
        newsletterButton.classList.remove("is-activating");
    }, 280);
});

newsletterClose.addEventListener("click", () => {
    newsletterDialog.close();
});
newsletterDialog.addEventListener("click", (event) => {
    if (event.target === newsletterDialog) {
        newsletterDialog.close();
    }
});
const newsletterForm = document.querySelector(".newsletter-form");
const newsletterNote = document.querySelector(".newsletter-note");

newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    newsletterNote.textContent =
        "This is a prototype. No subscription was created.";

    newsletterForm.reset();
});

// Do not retain demo form entries or its previous status between visits.
newsletterDialog.addEventListener("close", () => {
    newsletterForm.reset();
    newsletterNote.textContent =
        "Concept preview — no information is submitted.";
});

const heroImage = document.querySelector(".hero-image");

heroImage.addEventListener("click", () => {
    const showSpread = heroImage.classList.toggle("is-spread");

    heroImage.setAttribute("aria-pressed", String(showSpread));
});
const logoButton = document.querySelector(".logo-button");
const siteMenu = document.querySelector(".site-menu");
const menuClose = document.querySelector(".site-menu-close");

logoButton.addEventListener("click", () => {
    siteMenu.showModal();
    logoButton.setAttribute("aria-expanded", "true");
});

function closeMenu(destination) {
    if (siteMenu.classList.contains("is-closing")) {
        return;
    }

    const target = destination
        ? document.querySelector(destination)
        : null;

    if (target) {
        if (window.location.hash !== destination) {
            history.pushState(null, "", destination);
        }

        target.scrollIntoView({
            behavior: "instant"
        });
    }

    siteMenu.classList.add("is-closing");

    const finishClosing = () => {
        siteMenu.close();
        siteMenu.classList.remove("is-closing");
        logoButton.setAttribute("aria-expanded", "false");

        if (target) {
            target.setAttribute("tabindex", "-1");
            target.focus({ preventScroll: true });
        }
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finishClosing();
    } else {
        setTimeout(finishClosing, 200);
    }
}

menuClose.addEventListener("click", () => {
    closeMenu();
});

siteMenu.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeMenu();
});

siteMenu.addEventListener("click", (event) => {
    const link = event.target.closest("a");

    if (link && link.hash) {
        event.preventDefault();
        closeMenu(link.hash);
    }
});
const menuLogo = document.querySelector(".site-menu-logo");

menuLogo.addEventListener("click", () => {
    closeMenu();
});

const publicationDialog = document.querySelector(".publication-dialog");
const publicationClose = document.querySelector(".publication-close");
const previewImage = document.querySelector(".publication-preview-image");
const previewTitle = document.querySelector("#publication-preview-title");
const previewAuthor = document.querySelector(".publication-preview-author");
const previewDescription = document.querySelector(".publication-preview-description");

const publicationButtons =
    document.querySelectorAll(".publication-image");

publicationButtons.forEach((button) => {
    button.addEventListener("click", () => {

        const figure = button.closest(".publication");
        const image = button.querySelector("img");

        previewImage.src = image.currentSrc || image.src;
        previewImage.alt = image.alt;

        previewTitle.textContent =
            figure.querySelector("h3").textContent;

        previewAuthor.textContent =
            figure.querySelector("figcaption p").textContent;

        previewDescription.textContent = figure.dataset.description || "";

        publicationDialog.showModal();
    });
});

publicationClose.addEventListener("click", () => {
    publicationDialog.close();
});

publicationDialog.addEventListener("click", (event) => {
    if (event.target === publicationDialog) {
        publicationDialog.close();
    }
});

const pointerMotion = window.matchMedia(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
);

publicationButtons.forEach((button) => {
    button.addEventListener("pointermove", (event) => {
        if (!pointerMotion.matches || event.pointerType === "touch") return;

        const bounds = button.getBoundingClientRect();

        const x = (event.clientX - bounds.left)
            / bounds.width - 0.5;

        const y = (event.clientY - bounds.top)
            / bounds.height - 0.5;

        const maxX = Math.min(4, bounds.width * 0.018);
        const maxY = Math.min(4, bounds.height * 0.018);

        button.style.setProperty("--move-x", `${x * maxX * 2}px`);
        button.style.setProperty("--move-y", `${y * maxY * 2}px`);
    });

    button.addEventListener("pointerleave", () => {
        button.style.setProperty("--move-x", "0px");
        button.style.setProperty("--move-y", "0px");
    });

});
