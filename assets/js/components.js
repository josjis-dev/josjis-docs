/**
 * Manages reusable interface components across the documentation website.
 */

import { initializeDocsHeader } from "./header.js";
import { initializeDocsFooter } from "./footer.js";

const COMPONENT_SELECTORS = Object.freeze({
    header: "[data-josjis-header]",
    footer: "[data-josjis-footer]"
});

async function initializeHeader() {
    const headerMount = document.querySelector(COMPONENT_SELECTORS.header);

    if (!headerMount) {
        return false;
    }

    if (headerMount.dataset.initialized === "true") {
        return true;
    }

    if (headerMount.dataset.initializing === "true") {
        return headerMount.initializationPromise || false;
    }

    headerMount.dataset.initializing = "true";
    const initializationPromise = initializeDocsHeader();
    headerMount.initializationPromise = initializationPromise;

    try {
        return await initializationPromise;
    } finally {
        delete headerMount.dataset.initializing;
        delete headerMount.initializationPromise;
    }
}

function initializeFooter() {
    const footerMount = document.querySelector(COMPONENT_SELECTORS.footer);

    if (!footerMount) {
        return false;
    }

    if (footerMount.dataset.initialized === "true") {
        return true;
    }

    return initializeDocsFooter();
}

async function initializeComponents() {
    const [headerInitialized, footerInitialized] = await Promise.all([
        initializeHeader(),
        Promise.resolve(initializeFooter())
    ]);

    const result = {
        initialized: true,
        header: headerInitialized,
        footer: footerInitialized,
        success: headerInitialized && footerInitialized
    };

    if (result.success) {
        console.info("[JosJis Documentation] Components initialized.", result);
    } else {
        console.warn("[JosJis Documentation] Components initialized with errors.", result);
    }

    return result;
}

function initializeDocumentationComponents() {
    if (document.readyState === "loading") {
        return new Promise(resolve => {
            document.addEventListener("DOMContentLoaded", () => {
                initializeComponents().then(resolve);
            }, { once: true });
        });
    }

    return initializeComponents();
}

Object.assign(window, {
    initializeComponents,
    initializeHeader,
    initializeFooter,
    initializeDocumentationComponents
});

initializeDocumentationComponents().catch(error => {
    console.error("[JosJis Documentation] Component startup failed:", error);
});

export {
    initializeComponents,
    initializeHeader,
    initializeFooter,
    initializeDocumentationComponents
};
