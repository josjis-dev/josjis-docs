/**
 * ============================================================
 * PROJECT: JOSJIS
 * MODULE: DOCUMENTATION APPLICATION ENTRY POINT
 * ============================================================
 */

const DOCS_MODULES = {
    navigation: "./navigation.js",
    search: "./search.js"
};

const SHARED_MODULES = {
    header: "https://josjis.dev/assets/js/header.js",
    footer: "https://josjis.dev/assets/js/footer.js"
};

/**
 * Load shared JosJis components.
 */
async function initializeSharedComponents() {
    const results = await Promise.allSettled([
        import(SHARED_MODULES.header),
        import(SHARED_MODULES.footer)
    ]);

    const names = ["Header", "Footer"];

    results.forEach((result, index) => {
        if (result.status === "rejected") {
            console.error(
                `Failed to initialize JosJis ${names[index]}:`,
                result.reason
            );
        }
    });
}

/**
 * Load and initialize a documentation module.
 */
async function initializeDocsModule(path, initializer) {
    try {
        const module = await import(path);

        if (typeof module[initializer] === "function") {
            await module[initializer]();
        }
    } catch (error) {
        console.error(
            `Failed to initialize documentation module (${path}):`,
            error
        );
    }
}

/**
 * Initialize the documentation application.
 */
async function initializeDocumentation() {
    await initializeSharedComponents();

    await Promise.all([
        initializeDocsModule(
            DOCS_MODULES.navigation,
            "initializeNavigation"
        ),

        initializeDocsModule(
            DOCS_MODULES.search,
            "initializeSearch"
        )
    ]);

    document.documentElement.classList.add("docs-ready");

    console.info("JosJis Documentation initialized successfully.");
}

/**
 * Start application initialization.
 */
if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeDocumentation,
        { once: true }
    );
} else {
    initializeDocumentation();
}
