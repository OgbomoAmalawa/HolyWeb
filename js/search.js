/* ==========================================
   LIVING TESTIMONIES
   Search
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeSearch();

});

function initializeSearch() {

    const input = $("#searchInput");

    if (!input) return;

    input.addEventListener("input", filterTestimonies);

}

function filterTestimonies(event) {

    const searchText = event.target.value
        .toLowerCase()
        .trim();

    const cards = document.querySelectorAll(".testimony-card");

    cards.forEach(card => {

        const text = card.textContent.toLowerCase();

        if (text.includes(searchText)) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

}

/**
 * Clear Search
 */

function clearSearch() {

    const input = $("#searchInput");

    if (!input) return;

    input.value = "";

    filterTestimonies({

        target: input

    });

}