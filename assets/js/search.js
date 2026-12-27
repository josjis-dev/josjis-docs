/**
 * ============================================================
 * PROJECT: JOSJIS DOCUMENTATION
 * MODULE: DOCUMENTATION SEARCH
 * ============================================================
 *
 * PURPOSE:
 * Provides client-side search functionality for documentation.
 *
 * RESPONSIBILITIES:
 * - Search documentation cards.
 * - Match titles, descriptions, and URLs.
 * - Display search result information.
 * - Filter cards without reloading the page.
 * - Support keyboard interactions.
 *
 * ARCHITECTURE:
 * - No database required.
 * - Search data is extracted from existing HTML elements.
 */

// ============================================================
// 1. SEARCH CONFIGURATION
// ============================================================

const SEARCH_CONFIG = Object.freeze({
    formSelector: "#docsSearchForm",
    inputSelector: "#docsSearchInput",
    cardSelector: ".docs-card",
    sectionSelector: ".docs-grid",
    resultClass: "docs-search-result",
    minimumQueryLength: 1
});


// ============================================================
// 2. NORMALIZE SEARCH TEXT
// ============================================================

/**
 * Normalize text for consistent searching.
 *
 * @param {string} value - Original text.
 * @returns {string} Normalized text.
 */
function normalizeSearchText(value) {

    return String(value || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, " ")
        .trim();

}


// ============================================================
// 3. EXTRACT SEARCHABLE CONTENT
// ============================================================

/**
 * Extract searchable content from a documentation card.
 *
 * @param {HTMLElement} card - Documentation card.
 * @returns {string} Searchable text.
 */
function getSearchableContent(card) {

    const title =
        card.querySelector("h3")?.textContent || "";

    const description =
        card.querySelector("p")?.textContent || "";

    const link =
        card.getAttribute("href") || "";

    return normalizeSearchText(
        `${title} ${description} ${link}`
    );

}


// ============================================================
// 4. CREATE SEARCH RESULT ELEMENT
// ============================================================

/**
 * Create or retrieve the search result element.
 *
 * @returns {HTMLElement|null} Result element.
 */
function createResultElement() {

    let result = document.querySelector(
        `.${SEARCH_CONFIG.resultClass}`
    );

    if (result) {
        return result;
    }

    const section = document.querySelector(
        SEARCH_CONFIG.sectionSelector
    );

    if (!section) {
        return null;
    }

    result = document.createElement("p");

    result.className = SEARCH_CONFIG.resultClass;

    result.setAttribute("role", "status");
    result.setAttribute("aria-live", "polite");

    section.insertAdjacentElement(
        "beforebegin",
        result
    );

    return result;

}


// ============================================================
// 5. PERFORM DOCUMENTATION SEARCH
// ============================================================

/**
 * Filter documentation cards based on the search query.
 *
 * @param {string} query - Search query.
 * @param {HTMLElement[]} cards - Documentation cards.
 * @param {HTMLElement|null} resultElement - Result message.
 * @returns {Object} Search results.
 */
function performSearch(query, cards, resultElement) {

    const normalizedQuery = normalizeSearchText(query);

    let visibleCount = 0;

    cards.forEach((card) => {

        const searchableContent =
            getSearchableContent(card);

        const matches =
            normalizedQuery.length <
            SEARCH_CONFIG.minimumQueryLength ||
            searchableContent.includes(normalizedQuery);

        card.hidden = !matches;

        if (matches) {
            visibleCount++;
        }

    });

    if (!resultElement) {

        return {
            query: normalizedQuery,
            visibleCount,
            totalCount: cards.length
        };

    }

    if (!normalizedQuery) {

        resultElement.textContent = "";

        return {
            query: normalizedQuery,
            visibleCount,
            totalCount: cards.length
        };

    }

    if (visibleCount === 0) {

        resultElement.textContent =
            "No documentation found. Try another search term.";

    } else {

        resultElement.textContent =
            `${visibleCount} documentation section${visibleCount === 1 ? "" : "s"} found.`;

    }

    return {
        query: normalizedQuery,
        visibleCount,
        totalCount: cards.length
    };

}


// ============================================================
// 6. CLEAR DOCUMENTATION SEARCH
// ============================================================

/**
 * Clear the search input and restore all documentation cards.
 *
 * @param {HTMLInputElement} input - Search input.
 * @param {HTMLElement[]} cards - Documentation cards.
 * @param {HTMLElement|null} resultElement - Result message.
 */
function clearSearch(input, cards, resultElement) {

    input.value = "";

    performSearch(
        "",
        cards,
        resultElement
    );

    input.focus();

}


// ============================================================
// 7. INITIALIZE DOCUMENTATION SEARCH
// ============================================================

/**
 * Initialize documentation search functionality.
 *
 * @returns {boolean} Initialization status.
 */
export function initializeSearch() {

    const form = document.querySelector(
        SEARCH_CONFIG.formSelector
    );

    const input = document.querySelector(
        SEARCH_CONFIG.inputSelector
    );

    const cards = Array.from(
        document.querySelectorAll(
            SEARCH_CONFIG.cardSelector
        )
    );

    if (!form && !input && cards.length === 0) {
        return true;
    }

    if (!form || !input || cards.length === 0) {
        console.warn("[JosJis Documentation] Search markup is incomplete.");
        return false;
    }

    if (
        form.dataset.docsSearchInitialized === "true"
    ) {

        return true;

    }

    form.dataset.docsSearchInitialized = "true";

    if (window.location.hash === "#docsSearchInput") {
        requestAnimationFrame(() => input.focus());
    }

    const resultElement = createResultElement();


    // Search while typing.

    input.addEventListener("input", () => {

        performSearch(
            input.value,
            cards,
            resultElement
        );

    });


    // Handle form submission.

    form.addEventListener("submit", (event) => {

        event.preventDefault();

        performSearch(
            input.value,
            cards,
            resultElement
        );

        input.focus();

    });


    // Restore cards when the search input is cleared.

    input.addEventListener("search", () => {

        if (!input.value) {

            performSearch(
                "",
                cards,
                resultElement
            );

        }

    });


    // Clear search using the Escape key.

    input.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {

            clearSearch(
                input,
                cards,
                resultElement
            );

        }

    });


    console.info(
        "[JosJis Documentation] Search initialized successfully."
    );

    return true;

}


// ============================================================
// 8. MODULE EXPORTS
// ============================================================

export {
    normalizeSearchText,
    getSearchableContent,
    createResultElement,
    performSearch,
    clearSearch
};
