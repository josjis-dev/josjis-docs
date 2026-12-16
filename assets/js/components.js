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
 *
 * IMPORTANT:
 * - Keep header and footer implementation in separate files.
 * - Do not duplicate component rendering logic.
 * - Do not import the main website components.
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
// 3. INITIALIZATION STATE
// ============================================================

let componentsInitialized = false;


// ============================================================
// 4. INITIALIZE HEADER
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

    initializeDocsHeader();

    return true;

}


// ============================================================
// 5. INITIALIZE FOOTER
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

    initializeDocsFooter();

    return true;

}


// ============================================================
// 6. INITIALIZE ALL COMPONENTS
// ============================================================

/**
 * Initialize all available documentation components.
 *
 * @param {boolean} force - Force initialization again.
 * @returns {Object} Component initialization results.
 */
function initializeComponents(force = false) {

    if (componentsInitialized && !force) {
        return {
            initialized: false,
            reason: "Components have already been initialized."
        };
    }

    const headerInitialized = initializeHeader();
    const footerInitialized = initializeFooter();

    componentsInitialized = true;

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
// 7. INITIALIZE DOCUMENTATION COMPONENTS
// ============================================================

/**
 * Initialize components after the document is ready.
 */
function initializeDocumentationComponents() {

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            () => initializeComponents(),
            { once: true }
        );

        return;

    }

    initializeComponents();

}


// ============================================================
// 8. GLOBAL COMPONENT REGISTRATION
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
// 9. AUTOMATIC INITIALIZATION
// ============================================================

initializeDocumentationComponents();


// ============================================================
// 10. MODULE EXPORTS
// ============================================================

export {
    initializeComponents,
    initializeHeader,
    initializeFooter,
    initializeDocumentationComponents
};
