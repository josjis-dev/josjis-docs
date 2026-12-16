/**
 * ============================================================
 * PROJECT: JOSJIS DOCUMENTATION
 * MODULE: SHARED UI COMPONENTS
 * FILE: assets/js/components.js
 * ============================================================
 *
 * PURPOSE:
 * Manages reusable interface components across the
 * JosJis Documentation website.
 *
 * RESPONSIBILITIES:
 * - Initialize the documentation header.
 * - Initialize the documentation footer.
 * - Prevent duplicate component initialization.
 * - Support pages with optional component containers.
 * - Expose component initialization functions globally.
 *
 * ARCHITECTURE:
 * - Header rendering is handled by header.js.
 * - Footer rendering is handled by footer.js.
 * - Documentation functionality is handled by docs.js.
 */

// ============================================================
// 1. IMPORT DOCUMENTATION COMPONENTS
// ============================================================

import { initializeDocsHeader } from "./header.js";
import { initializeDocsFooter } from "./footer.js";


// ============================================================
// 2. COMPONENT SELECTORS
// ============================================================

const COMPONENT_SELECTORS = Object.freeze({
    header: "[data-josjis-header]",
    footer: "[data-josjis-footer]"
});


// ============================================================
// 3. INITIALIZE HEADER
// ============================================================

/**
 * Initialize the documentation header.
 *
 * @returns {boolean} Initialization status.
 */
function initializeHeader() {

    const headerMount = document.querySelector(
        COMPONENT_SELECTORS.header
    );

    if (!headerMount) {
        return false;
    }

    if (headerMount.dataset.initialized === "true") {
        return true;
    }

    return initializeDocsHeader();

}


// ============================================================
// 4. INITIALIZE FOOTER
// ============================================================

/**
 * Initialize the documentation footer.
 *
 * @returns {boolean} Initialization status.
 */
function initializeFooter() {

    const footerMount = document.querySelector(
        COMPONENT_SELECTORS.footer
    );

    if (!footerMount) {
        return false;
    }

    if (footerMount.dataset.initialized === "true") {
        return true;
    }

    return initializeDocsFooter();

}


// ============================================================
// 5. INITIALIZE ALL COMPONENTS
// ============================================================

/**
 * Initialize all available documentation components.
 *
 * @returns {Object} Component initialization results.
 */
function initializeComponents() {

    const headerInitialized = initializeHeader();
    const footerInitialized = initializeFooter();

    const result = {
        initialized: true,
        header: headerInitialized,
        footer: footerInitialized
    };

    console.info(
        "[JosJis Documentation] Components initialized.",
        result
    );

    return result;

}


// ============================================================
// 6. INITIALIZE DOCUMENTATION COMPONENTS
// ============================================================

/**
 * Initialize components after the document is ready.
 */
function initializeDocumentationComponents() {

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeComponents,
            { once: true }
        );

        return;

    }

    initializeComponents();

}


// ============================================================
// 7. GLOBAL COMPONENT REGISTRATION
// ============================================================

/**
 * Expose component functions globally.
 */
Object.assign(window, {

    initializeComponents,
    initializeHeader,
    initializeFooter,
    initializeDocumentationComponents

});


// ============================================================
// 8. AUTOMATIC INITIALIZATION
// ============================================================

initializeDocumentationComponents();


// ============================================================
// 9. MODULE EXPORTS
// ============================================================

export {
    initializeComponents,
    initializeHeader,
    initializeFooter,
    initializeDocumentationComponents
};
