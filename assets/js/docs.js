/**
 * ============================================================
 * PROJECT: JOSJIS DOCUMENTATION
 * MODULE: DOCUMENTATION APPLICATION ENTRY POINT
 * ============================================================
 *
 * PURPOSE:
 * Initializes the documentation application modules.
 *
 * RESPONSIBILITIES:
 * - Initialize documentation navigation.
 * - Initialize documentation search.
 * - Handle module initialization errors.
 * - Mark the documentation application as ready.
 *
 * ARCHITECTURE:
 * - Shared UI components are managed by components.js.
 * - Navigation is managed by navigation.js.
 * - Search is managed by search.js.
 */

// ============================================================
// 1. DOCUMENTATION MODULES
// ============================================================

const DOCS_MODULES = Object.freeze({
    navigation: {
        path: "./navigation.js",
        initializer: "initializeNavigation"
    },

    search: {
        path: "./search.js",
        initializer: "initializeSearch"
    }
});


// ============================================================
// 2. INITIALIZE DOCUMENTATION MODULE
// ============================================================

/**
 * Load and initialize a documentation module.
 *
 * @param {Object} moduleConfig - Module configuration.
 * @returns {Promise<boolean>} Initialization status.
 */
async function initializeDocsModule(moduleConfig) {

    try {

        const module = await import(moduleConfig.path);

        const initializer = module[moduleConfig.initializer];

        if (typeof initializer !== "function") {

            console.warn(
                `Initializer not found for ${moduleConfig.path}.`
            );

            return false;

        }

        await initializer();

        return true;

    } catch (error) {

        console.error(
            `Failed to initialize documentation module (${moduleConfig.path}):`,
            error
        );

        return false;

    }

}


// ============================================================
// 3. INITIALIZE ALL DOCUMENTATION MODULES
// ============================================================

/**
 * Initialize all documentation modules.
 *
 * @returns {Promise<Object>} Initialization results.
 */
async function initializeDocumentation() {

    const results = await Promise.all([

        initializeDocsModule(DOCS_MODULES.navigation),

        initializeDocsModule(DOCS_MODULES.search)

    ]);

    const navigationInitialized = results[0];
    const searchInitialized = results[1];

    const initializationResult = {
        navigation: navigationInitialized,
        search: searchInitialized,
        success: navigationInitialized && searchInitialized
    };

    document.documentElement.classList.add("docs-ready");

    if (initializationResult.success) {

        console.info(
            "[JosJis Documentation] Application initialized successfully."
        );

    } else {

        console.warn(
            "[JosJis Documentation] Application initialized with errors.",
            initializationResult
        );

    }

    return initializationResult;

}


// ============================================================
// 4. START DOCUMENTATION APPLICATION
// ============================================================

/**
 * Start application initialization after the document is ready.
 */
function startDocumentation() {

    initializeDocumentation();

}


if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        startDocumentation,
        { once: true }
    );

} else {

    startDocumentation();

}


// ============================================================
// 5. MODULE EXPORTS
// ============================================================

export {
    initializeDocumentation,
    initializeDocsModule,
    startDocumentation
};
