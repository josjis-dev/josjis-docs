/**
 * ============================================================
 * PROJECT: JOSJIS DOCUMENTATION
 * MODULE: DOCUMENTATION FOOTER
 * FILE: assets/js/footer.js
 * ============================================================
 *
 * PURPOSE:
 * Renders the shared footer across the documentation website.
 *
 * RESPONSIBILITIES:
 * - Display the JosJis brand.
 * - Display documentation navigation links.
 * - Display ecosystem links.
 * - Display social media links.
 * - Display the current copyright year.
 *
 * ARCHITECTURE:
 * - Footer initialization is managed by components.js.
 * - Footer styling is managed by docs.css.
 *
 * IMPORTANT:
 * - Do not initialize the footer automatically.
 * - Do not import components from the main website.
 */

// ============================================================
// 1. FOOTER CONFIGURATION
// ============================================================

const DOCS_FOOTER_SECTIONS = [
    {
        title: "Documentation",
        links: [
            {
                label: "Getting Started",
                href: "/getting-started/"
            },
            {
                label: "About JosJis",
                href: "/about/"
            },
            {
                label: "JJS Token",
                href: "/token/"
            },
            {
                label: "Wallet & App",
                href: "/wallet/"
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
                label: "Security",
                href: "/security/"
            }
        ]
    },
    {
        title: "Ecosystem",
        links: [
            {
                label: "Main Website",
                href: "https://josjis.dev/"
            },
            {
                label: "Member Area",
                href: "https://app.josjis.dev/"
            },
            {
                label: "Staking",
                href: "https://staking.josjis.dev/"
            },
            {
                label: "Liquidity",
                href: "https://liquidity.josjis.dev/"
            }
        ]
    },
    {
        title: "Resources",
        links: [
            {
                label: "Developers",
                href: "/developers/"
            },
            {
                label: "FAQ & Support",
                href: "/faq/"
            },
            {
                label: "X",
                href: "https://x.com/JosJisToken"
            },
            {
                label: "Telegram",
                href: "https://t.me/josjis_token"
            },
            {
                label: "TikTok",
                href: "https://www.tiktok.com/@josjistoken"
            }
        ]
    }
];


// ============================================================
// 2. FOOTER LINK GENERATOR
// ============================================================

function createFooterSection(section) {

    const links = section.links.map((link) => {

        const isExternal = link.href.startsWith("https://");

        return `
            <li>
                <a
                    href="${link.href}"
                    ${isExternal
                        ? 'target="_blank" rel="noopener noreferrer"'
                        : ""}
                >
                    ${link.label}

                    ${isExternal
                        ? '<span aria-hidden="true">&#8599;</span>'
                        : ""}
                </a>
            </li>
        `;

    }).join("");

    return `
        <div class="docs-footer-column">

            <h3>${section.title}</h3>

            <ul>
                ${links}
            </ul>

        </div>
    `;

}


// ============================================================
// 3. INITIALIZE DOCUMENTATION FOOTER
// ============================================================

/**
 * Render and initialize the documentation footer.
 *
 * @returns {boolean} Footer initialization status.
 */
export function initializeDocsFooter() {

    const footerMount = document.querySelector(
        "[data-josjis-footer]"
    );

    if (!footerMount) {
        return false;
    }

    if (footerMount.dataset.initialized === "true") {
        return true;
    }

    const currentYear = new Date().getFullYear();

    footerMount.innerHTML = `
        <footer class="docs-site-footer">

            <div class="docs-footer-container">

                <div class="docs-footer-main">

                    <div class="docs-footer-brand">

                        <a
                            href="/"
                            class="docs-footer-logo-link"
                            aria-label="JosJis Documentation Home"
                        >

                            <img
                                src="https://josjis.dev/assets/images/josjis-logo-circle.png"
                                alt="JosJis Logo"
                                class="docs-footer-logo"
                                loading="lazy"
                            >

                            <span class="docs-footer-brand-name">
                                JosJis
                                <small>Documentation</small>
                            </span>

                        </a>

                        <p>
                            Official documentation for the JosJis ecosystem.
                            Learn, explore, and understand the technology
                            behind JosJis.
                        </p>

                        <span class="docs-footer-tagline">
                            One token. One community. Many possibilities.
                        </span>

                    </div>

                    <div class="docs-footer-links">
                        ${DOCS_FOOTER_SECTIONS
                            .map(createFooterSection)
                            .join("")}
                    </div>

                </div>

                <div class="docs-footer-bottom">

                    <p>
                        &copy; ${currentYear} JosJis.
                        All rights reserved.
                    </p>

                    <p class="docs-footer-disclaimer">
                        Official JosJis documentation.
                    </p>

                </div>

            </div>

        </footer>
    `;

    footerMount.dataset.initialized = "true";

    return true;

}
