/**
 * ============================================================
 * PROJECT: JOSJIS DOCUMENTATION
 * MODULE: DOCUMENTATION HEADER
 * FILE: assets/js/header.js
 * ============================================================
 *
 * PURPOSE:
 * Renders and manages the documentation website header.
 *
 * RESPONSIBILITIES:
 * - Render the documentation brand.
 * - Display desktop navigation.
 * - Display mobile navigation.
 * - Highlight the active navigation link.
 * - Handle mobile menu interactions.
 * - Connect the header search button.
 *
 * ARCHITECTURE:
 * - Header initialization is managed by components.js.
 * - Header styling is managed by docs.css.
 */

// ============================================================
// 1. HEADER NAVIGATION CONFIGURATION
// ============================================================

const DOCS_HEADER_LINKS = [
    {
        label: "Home",
        href: "/"
    },
    {
        label: "Getting Started",
        href: "/getting-started/"
    },
    {
        label: "Token",
        href: "/token/"
    },
    {
        label: "Staking",
        href: "/staking/"
    },
    {
        label: "Liquidity",
        href: "/liquidity/"
    },
    {
        label: "Developers",
        href: "/developers/"
    },
    {
        label: "FAQ",
        href: "/faq/"
    }
];


// ============================================================
// 2. NAVIGATION LINK GENERATOR
// ============================================================

function createNavigationLinks() {
    const currentPath = normalizePath(
        window.location.pathname
    );

    return DOCS_HEADER_LINKS.map((link) => {
        const isActive =
            currentPath === normalizePath(link.href);

        return `
            <a
                class="docs-header-link${isActive ? " is-active" : ""}"
                href="${link.href}"
                ${isActive ? 'aria-current="page"' : ""}
            >
                ${link.label}
            </a>
        `;
    }).join("");
}


/**
 * Normalize a navigation path.
 *
 * @param {string} path - Original URL path.
 * @returns {string} Normalized URL path.
 */
function normalizePath(path) {
    const normalized = String(path || "/")
        .replace(/\/+/g, "/");

    if (normalized === "/") {
        return "/";
    }

    return normalized.endsWith("/")
        ? normalized
        : `${normalized}/`;
}


// ============================================================
// 3. INITIALIZE DOCUMENTATION HEADER
// ============================================================

/**
 * Render and initialize the documentation header.
 *
 * @returns {boolean} Header initialization status.
 */
export function initializeDocsHeader() {
    const headerMount = document.querySelector(
        "[data-josjis-header]"
    );

    if (!headerMount) {
        return false;
    }

    if (headerMount.dataset.initialized === "true") {
        return true;
    }

    headerMount.innerHTML = `
        <header class="docs-site-header">

            <div class="docs-header-container">

                <a
                    href="/"
                    class="docs-header-brand"
                    aria-label="JosJis Documentation Home"
                >
                    <img
                        src="https://josjis.dev/assets/images/josjis-logo-circle.png"
                        alt="JosJis Logo"
                        class="docs-header-logo"
                    >

                    <span class="docs-header-brand-text">
                        <strong>JosJis</strong>
                        <span>Documentation</span>
                    </span>
                </a>

                <nav
                    class="docs-desktop-navigation"
                    aria-label="Main navigation"
                >
                    ${createNavigationLinks()}
                </nav>

                <div class="docs-header-actions">

                    <button
                        type="button"
                        class="docs-search-button"
                        id="docsHeaderSearch"
                        aria-label="Search documentation"
                    >
                        <span
                            class="docs-search-icon"
                            aria-hidden="true"
                        >
                            &#9906;
                        </span>

                        <span>Search</span>
                    </button>

                    <button
                        type="button"
                        class="docs-menu-toggle"
                        id="docsMenuToggle"
                        aria-label="Open navigation menu"
                        aria-expanded="false"
                        aria-controls="docsMobileNavigation"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>

                </div>

            </div>

            <div
                class="docs-mobile-navigation"
                id="docsMobileNavigation"
                hidden
            >
                <nav aria-label="Mobile navigation">
                    ${createNavigationLinks()}
                </nav>

                <a
                    href="https://josjis.dev/"
                    class="docs-mobile-main-link"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Visit JosJis Website
                    <span aria-hidden="true">&#8599;</span>
                </a>

            </div>

        </header>
    `;

    headerMount.dataset.initialized = "true";

    initializeMobileNavigation(headerMount);
    initializeHeaderSearch(headerMount);

    return true;
}


// ============================================================
// 4. MOBILE NAVIGATION
// ============================================================

/**
 * Initialize mobile navigation interactions.
 *
 * @param {HTMLElement} headerMount - Header container.
 */
function initializeMobileNavigation(headerMount) {
    const menuToggle = headerMount.querySelector(
        "#docsMenuToggle"
    );

    const mobileNavigation = headerMount.querySelector(
        "#docsMobileNavigation"
    );

    if (!menuToggle || !mobileNavigation) {
        return;
    }

    /**
     * Close the mobile navigation.
     */
    function closeMobileMenu() {
        mobileNavigation.hidden = true;

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        menuToggle.classList.remove("is-open");
        mobileNavigation.classList.remove("is-open");
    }

    /**
     * Open the mobile navigation.
     */
    function openMobileMenu() {
        mobileNavigation.hidden = false;

        menuToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

        menuToggle.classList.add("is-open");
        mobileNavigation.classList.add("is-open");
    }

    menuToggle.addEventListener("click", () => {
        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

        if (isExpanded) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });

    mobileNavigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            !mobileNavigation.hidden
        ) {
            closeMobileMenu();
            menuToggle.focus();
        }
    });

    document.addEventListener("click", (event) => {
        if (
            !headerMount.contains(event.target) &&
            !mobileNavigation.hidden
        ) {
            closeMobileMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    });
}


// ============================================================
// 5. HEADER SEARCH
// ============================================================

/**
 * Connect the header search button to the documentation search.
 *
 * @param {HTMLElement} headerMount - Header container.
 */
function initializeHeaderSearch(headerMount) {
    const searchButton = headerMount.querySelector(
        "#docsHeaderSearch"
    );

    const menuToggle = headerMount.querySelector(
        "#docsMenuToggle"
    );

    const mobileNavigation = headerMount.querySelector(
        "#docsMobileNavigation"
    );

    if (!searchButton) {
        return;
    }

    searchButton.addEventListener("click", () => {
        const searchInput = document.getElementById(
            "docsSearchInput"
        );

        if (mobileNavigation) {
            mobileNavigation.hidden = true;
            mobileNavigation.classList.remove("is-open");
        }

        if (menuToggle) {
            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuToggle.classList.remove("is-open");
        }

        if (searchInput) {
            searchInput.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            searchInput.focus();

            return;
        }

        window.location.assign("/#docsSearchInput");
    });
}
