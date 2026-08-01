/* ==========================================
   LIVING TESTIMONIES
   Utility Functions
========================================== */

/**
 * Select one element
 */
const $ = (selector) => document.querySelector(selector);

/**
 * Select multiple elements
 */
const $$ = (selector) => document.querySelectorAll(selector);

/**
 * Generate random ID
 */
function generateId() {

    return crypto.randomUUID();

}

/**
 * Current Date
 */
function getCurrentDate() {

    return new Date().toLocaleDateString("en-US", {

        year: "numeric",

        month: "long",

        day: "numeric"

    });

}

/**
 * Escape HTML
 */
function escapeHTML(text) {

    const div = document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}

/**
 * Show Success Message
 */
function showSuccess(message) {

    alert(message);

}

/**
 * Show Error
 */
function showError(message) {

    alert(message);

}

/**
 * Open Modal
 */
function openModal(id) {

    $(id).style.display = "block";

}

/**
 * Close Modal
 */
function closeModal(id) {

    $(id).style.display = "none";

}

/**
 * Save locally
 */
function saveLocal(key, value) {

    localStorage.setItem(

        key,

        JSON.stringify(value)

    );

}

/**
 * Read local storage
 */
function loadLocal(key) {

    return JSON.parse(

        localStorage.getItem(key)

    );

}

/**
 * Copy text
 */
async function copyText(text) {

    await navigator.clipboard.writeText(text);

}

/**
 * Scroll to top
 */
function scrollTopPage() {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}