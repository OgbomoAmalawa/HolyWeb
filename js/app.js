/* ==========================================
   UNITED CHRISTIAN FIRE 🔥 AND MIRACLE FELLOWSHIP
   MAIN APPLICATION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeApp();

});

/* ==========================================
   INITIALIZE APP
========================================== */

function initializeApp() {

    console.log("United Christian Fellowship Started");

    setupModals();

    setupButtons();

    loadBooks();

    loadEncouragement();

    loadTestimonies();

}

/* ==========================================
   BUTTONS
========================================== */

function setupButtons() {

    const shareBtn = $("#shareBtn");

    if (shareBtn) {

        shareBtn.addEventListener("click", () => {

            openModal("#testimonyModal");

        });

    }

    const heroShareBtn = $("#shareBtnHero");

    if (heroShareBtn) {

        heroShareBtn.addEventListener("click", () => {

            openModal("#testimonyModal");

        });

    }

}

/* ==========================================
   MODALS
========================================== */

function setupModals() {

    const testimonyModal = $("#testimonyModal");

    const closeButton = $(".close");

    if (closeButton) {

        closeButton.addEventListener("click", () => {

            closeModal("#testimonyModal");

        });

    }

    window.addEventListener("click", (event) => {

        if (event.target === testimonyModal) {

            closeModal("#testimonyModal");

        }

    });

}

/* ==========================================
   TESTIMONY FORM
========================================== */

const testimonyForm = $("#testimonyForm");

if (testimonyForm) {

    testimonyForm.addEventListener(

        "submit",

        submitTestimony

    );

}

/* ==========================================
   SEARCH
========================================== */

const searchInput = $("#searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const search = searchInput.value.toLowerCase();

        const cards = document.querySelectorAll(".testimony-card");

        cards.forEach(card => {

            const text = card.innerText.toLowerCase();

            if (text.includes(search)) {

                card.style.display = "block";

            }

            else {

                card.style.display = "none";

            }

        });

    });

}

/* ==========================================
   PLACEHOLDER FUNCTIONS
========================================== */

if (typeof loadEncouragement !== "function") {

    function loadEncouragement() {}

}

if (typeof loadBooks !== "function") {

    function loadBooks() {}

}