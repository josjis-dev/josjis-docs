/**
 * ============================================================
 * PROJECT: JOSJIS
 * MODULE: DOCUMENTATION SEARCH
 * ============================================================
 */

const SEARCH_CONFIG = {
    formSelector: "#docsSearchForm",
    inputSelector: "#docsSearchInput",
    cardSelector: ".docs-card",
    sectionSelector: ".docs-grid",
    resultClass: "docs-search-result",
    minimumQueryLength: 1
};

/**
 * Normalize search text.
 */
function normalizeSearchText(value) {
    return String(value || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

/**
 * Extract searchable content from a documentation card.
 */
function getSearchableContent(card) {
    const title = card.querySelector("h3")?.textContent || "";
    const description = card.querySelector("p")?.textContent || "";
    const link = card.getAttribute("href") || "";

    return normalizeSearchText(
        `${title} ${description} ${link}`
    );
}

/**
 * Create the search result message.
 */
function createResultElement() {
    let result = document.querySelector(
        `.${SEARCH_CONFIG.resultClass}`
    );

    if (result) {
        return result;
    }

    result = document.createElement("p");

    result.className = SEARCH_CONFIG.resultClass;
    result.setAttribute("role", "status");
    result.setAttribute("aria-live", "polite");

    const section = document.querySelector(
        SEARCH_CONFIG.sectionSelector
    );

    if (section) {
        section.insertAdjacentElement("beforebegin", result);
    }

    return result;
}

/**
 * Perform documentation search.
 */
function performSearch(query, cards, resultElement) {
    const normalizedQuery = normalizeSearchText(query);

    let visibleCount = 0;

    cards.forEach((card) => {
        const searchableContent = getSearchableContent(card);

        const matches =
            normalizedQuery.length <
            SEARCH_CONFIG.minimumQueryLength ||
            searchableContent.includes(normalizedQuery);

        card.hidden = !matches;

        if (matches) {
            visibleCount++;
        }
    });

    if (!normalizedQuery) {
        resultElement.textContent = "";
        return;
    }

    if (visibleCount === 0) {
        resultElement.textContent =
            "No documentation found. Try another search term.";

        return;
    }

    resultElement.textContent =
        `${visibleCount} documentation section${visibleCount === 1 ? "" : "s"} found.`;
}

/**
 * Initialize documentation search.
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

    if (!form || !input || cards.length === 0) {
        return;
    }

    if (form.dataset.docsSearchInitialized === "true") {
        return;
    }

    form.dataset.docsSearchInitialized = "true";

    const resultElement = createResultElement();

    /**
     * Search while typing.
     */
    input.addEventListener("input", () => {
        performSearch(
            input.value,
            cards,
            resultElement
        );
    });

    /**
     * Handle search form submission.
     */
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        performSearch(
            input.value,
            cards,
            resultElement
        );

        input.focus();
    });

    /**
     * Restore all cards when the input is cleared.
     */
    input.addEventListener("search", () => {
        if (!input.value) {
            performSearch(
                "",
                cards,
                resultElement
            );
        }
    });

    console.info(
        "JosJis Documentation search initialized."
    );
}
