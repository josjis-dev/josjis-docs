/**
 * ============================================================
 * PROJECT: JOSJIS DOCUMENTATION
 * MODULE: DOCUMENTATION NAVIGATION
 * ============================================================
 *
 * PURPOSE:
 * Manages navigation behavior across documentation pages.
 *
 * RESPONSIBILITIES:
 * - Detect the current documentation page.
 * - Update active navigation links.
 * - Set accessible current-page attributes.
 * - Handle internal anchor navigation.
 *
 * NOTE:
 * Mobile menu interactions are managed by header.js.
 */

// ============================================================
// 1. NAVIGATION CONFIGURATION
// ============================================================

const NAVIGATION_CONFIG = Object.freeze({
    activeClass: "active",
    currentPageAttribute: "aria-current"
});


// ============================================================
// 2. NORMALIZE URL PATH
// ============================================================

/**
 * Normalize a URL path for comparison.
 *
 * @param {string} path - URL pathname.
 * @returns {string} Normalized pathname.
 */
function normalizePath(path) {

    if (!path || path === "/") {
        return "/";
    }

    return path.replace(/\/+$/, "") + "/";

}


// ============================================================
// 3. CHECK CURRENT PAGE
// ============================================================

/**
 * Determine whether a navigation link matches the current page.
 *
 * @param {HTMLAnchorElement} link - Navigation link.
 * @returns {boolean} Whether the link matches the current page.
 */
function isCurrentPage(link) {

    try {

        const linkUrl = new URL(
            link.href,
            window.location.origin
        );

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


// ============================================================
// 4. UPDATE ACTIVE NAVIGATION
// ============================================================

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


// ============================================================
// 5. INITIALIZE ANCHOR NAVIGATION
// ============================================================

/**
 * Initialize internal anchor navigation.
 */
function initializeAnchorNavigation() {

    const links = document.querySelectorAll(
        'a[href^="#"]'
    );

    links.forEach((link) => {

        if (
            link.dataset.docsAnchorInitialized === "true"
        ) {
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

            const prefersReducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            target.scrollIntoView({
                behavior: prefersReducedMotion ? "auto" : "smooth",
                block: "start"
            });

            if (!target.hasAttribute("tabindex")) {
                target.setAttribute("tabindex", "-1");
            }

            target.focus({
                preventScroll: true
            });

        });

    });

}


// ============================================================
// 6. INITIALIZE DOCUMENTATION NAVIGATION
// ============================================================

/**
 * Initialize documentation navigation features.
 *
 * @returns {Object} Initialization status.
 */
export function initializeNavigation() {

    updateActiveNavigation();

    initializeAnchorNavigation();

    const result = {
        activeNavigation: true,
        anchorNavigation: true
    };

    console.info(
        "[JosJis Documentation] Navigation initialized.",
        result
    );

    return result;

}


// ============================================================
// 7. MODULE EXPORTS
// ============================================================

export {
    normalizePath,
    isCurrentPage,
    updateActiveNavigation,
    initializeAnchorNavigation
};
