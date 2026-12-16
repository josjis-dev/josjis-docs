/**
 * ============================================================
 * PROJECT: JOSJIS
 * MODULE: DOCUMENTATION NAVIGATION
 * ============================================================
 */

const NAVIGATION_CONFIG = {
    activeClass: "active",
    mobileMenuClass: "docs-mobile-menu-open",
    currentPageAttribute: "aria-current",
    mobileBreakpoint: 768
};

/**
 * Normalize a URL path.
 */
function normalizePath(path) {
    if (!path || path === "/") {
        return "/";
    }

    return path.replace(/\/+$/, "") + "/";
}

/**
 * Determine whether a navigation link matches the current page.
 */
function isCurrentPage(link) {
    try {
        const linkUrl = new URL(link.href, window.location.origin);

        if (linkUrl.origin !== window.location.origin) {
            return false;
        }

        return (
            normalizePath(linkUrl.pathname) ===
            normalizePath(window.location.pathname)
        );
    } catch (error) {
        return false;
    }
}

/**
 * Update active navigation links.
 */
function updateActiveNavigation() {
    const links = document.querySelectorAll(
        "[data-docs-nav] a[href]"
    );

    links.forEach((link) => {
        const active = isCurrentPage(link);

        link.classList.toggle(
            NAVIGATION_CONFIG.activeClass,
            active
        );

        if (active) {
            link.setAttribute(
                NAVIGATION_CONFIG.currentPageAttribute,
                "page"
            );
        } else {
            link.removeAttribute(
                NAVIGATION_CONFIG.currentPageAttribute
            );
        }
    });
}

/**
 * Close the documentation mobile menu.
 */
function closeMobileMenu(menu, toggle) {
    if (!menu || !toggle) {
        return;
    }

    menu.classList.remove(
        NAVIGATION_CONFIG.mobileMenuClass
    );

    toggle.setAttribute("aria-expanded", "false");

    document.body.classList.remove("docs-menu-open");
}

/**
 * Initialize mobile navigation.
 *
 * Supported markup:
 *
 * <button data-docs-menu-toggle aria-expanded="false">
 *     Menu
 * </button>
 *
 * <nav data-docs-mobile-menu>
 *     ...
 * </nav>
 */
function initializeMobileNavigation() {
    const toggle = document.querySelector(
        "[data-docs-menu-toggle]"
    );

    const menu = document.querySelector(
        "[data-docs-mobile-menu]"
    );

    if (!toggle || !menu) {
        return;
    }

    if (toggle.dataset.docsNavigationInitialized === "true") {
        return;
    }

    toggle.dataset.docsNavigationInitialized = "true";

    if (!toggle.hasAttribute("aria-expanded")) {
        toggle.setAttribute("aria-expanded", "false");
    }

    if (!toggle.hasAttribute("aria-controls")) {
        if (!menu.id) {
            menu.id = "docs-mobile-navigation";
        }

        toggle.setAttribute("aria-controls", menu.id);
    }

    toggle.addEventListener("click", () => {
        const isOpen =
            menu.classList.toggle(
                NAVIGATION_CONFIG.mobileMenuClass
            );

        toggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        document.body.classList.toggle(
            "docs-menu-open",
            isOpen
        );
    });

    menu.addEventListener("click", (event) => {
        const link = event.target.closest("a");

        if (link) {
            closeMobileMenu(menu, toggle);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMobileMenu(menu, toggle);
            toggle.focus();
        }
    });

    document.addEventListener("click", (event) => {
        if (
            !menu.contains(event.target) &&
            !toggle.contains(event.target)
        ) {
            closeMobileMenu(menu, toggle);
        }
    });

    window.addEventListener("resize", () => {
        if (
            window.innerWidth >
            NAVIGATION_CONFIG.mobileBreakpoint
        ) {
            closeMobileMenu(menu, toggle);
        }
    });
}

/**
 * Initialize anchor navigation.
 */
function initializeAnchorNavigation() {
    const links = document.querySelectorAll(
        'a[href^="#"]'
    );

    links.forEach((link) => {
        if (link.dataset.docsAnchorInitialized === "true") {
            return;
        }

        link.dataset.docsAnchorInitialized = "true";

        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            let target;

            try {
                target = document.querySelector(targetId);
            } catch (error) {
                return;
            }

            if (!target) {
                return;
            }

            event.preventDefault();

            target.scrollIntoView({
                behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches
                    ? "auto"
                    : "smooth",
                block: "start"
            });

            if (!target.hasAttribute("tabindex")) {
                target.setAttribute("tabindex", "-1");
            }

            target.focus({ preventScroll: true });
        });
    });
}

/**
 * Initialize documentation navigation.
 */
export function initializeNavigation() {
    updateActiveNavigation();
    initializeMobileNavigation();
    initializeAnchorNavigation();

    console.info(
        "JosJis Documentation navigation initialized."
    );
}
