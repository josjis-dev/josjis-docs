/**
 * Initializes documentation navigation and optional page search.
 */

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

async function initializeDocsModule(moduleConfig) {
    try {
        const module = await import(moduleConfig.path);
        const initializer = module[moduleConfig.initializer];

        if (typeof initializer !== "function") {
            console.warn(`Initializer not found for ${moduleConfig.path}.`);
            return false;
        }

        const result = await initializer();
        return result !== false;
    } catch (error) {
        console.error(
            `Failed to initialize documentation module (${moduleConfig.path}):`,
            error
        );
        return false;
    }
}

async function initializeDocumentation() {
    const [navigationInitialized, searchInitialized] = await Promise.all([
        initializeDocsModule(DOCS_MODULES.navigation),
        initializeDocsModule(DOCS_MODULES.search)
    ]);

    const result = {
        navigation: navigationInitialized,
        search: searchInitialized,
        success: navigationInitialized && searchInitialized
    };

    document.documentElement.classList.add("docs-ready");

    if (result.success) {
        console.info("[JosJis Documentation] Application initialized successfully.");
    } else {
        console.warn("[JosJis Documentation] Application initialized with errors.", result);
    }

    return result;
}

function startDocumentation() {
    return initializeDocumentation().catch(error => {
        console.error("[JosJis Documentation] Startup failed:", error);
        return {
            navigation: false,
            search: false,
            success: false
        };
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startDocumentation, { once: true });
} else {
    startDocumentation();
}

export {
    initializeDocumentation,
    initializeDocsModule,
    startDocumentation
};
