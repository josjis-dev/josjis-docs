const DOCS_HEADER_LINKS = [
    {
        label: "Home",
        href: "/"
    },
    {
        label: "Getting Started",
        href: "/docs/getting-started/"
    },
    {
        label: "Token",
        href: "/docs/token/"
    },
    {
        label: "Staking",
        href: "/docs/staking/"
    },
    {
        label: "Liquidity",
        href: "/docs/liquidity/"
    },
    {
        label: "Developers",
        href: "/docs/developers/"
    },
    {
        label: "FAQ",
        href: "/docs/faq/"
    }
];

function createNavigationLinks() {
    return DOCS_HEADER_LINKS.map((link) => {
        const isActive = window.location.pathname === link.href;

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

function initializeDocsHeader() {
    const headerMount = document.querySelector("[data-josjis-header]");

    if (!headerMount || headerMount.dataset.initialized === "true") {
        return;
    }

    headerMount.dataset.initialized = "true";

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
                        <span class="docs-search-icon" aria-hidden="true">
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

    const menuToggle = document.getElementById("docsMenuToggle");
    const mobileNavigation = document.getElementById("docsMobileNavigation");
    const searchButton = document.getElementById("docsHeaderSearch");

    function closeMobileMenu() {
        mobileNavigation.hidden = true;
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.classList.remove("is-open");
    }

    menuToggle.addEventListener("click", () => {
        const isExpanded =
            menuToggle.getAttribute("aria-expanded") === "true";

        if (isExpanded) {
            closeMobileMenu();
            return;
        }

        mobileNavigation.hidden = false;
        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");
        menuToggle.classList.add("is-open");
    });

    mobileNavigation.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMobileMenu();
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

    searchButton.addEventListener("click", () => {
        const searchInput = document.getElementById("docsSearchInput");

        if (searchInput) {
            searchInput.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            searchInput.focus();
            closeMobileMenu();
            return;
        }

        window.location.assign("/#docsSearchInput");
    });
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeDocsHeader,
        { once: true }
    );
} else {
    initializeDocsHeader();
}
