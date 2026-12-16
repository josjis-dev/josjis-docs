const DOCS_FOOTER_SECTIONS = [
    {
        title: "Documentation",
        links: [
            { label: "Getting Started", href: "/docs/getting-started/" },
            { label: "About JosJis", href: "/docs/about/" },
            { label: "JJS Token", href: "/docs/token/" },
            { label: "Wallet & App", href: "/docs/wallet/" },
            { label: "Security", href: "/docs/security/" }
        ]
    },
    {
        title: "Ecosystem",
        links: [
            { label: "Main Website", href: "https://josjis.dev/" },
            { label: "Member Area", href: "https://app.josjis.dev/" },
            { label: "Staking", href: "https://staking.josjis.dev/" },
            { label: "Liquidity", href: "https://liquidity.josjis.dev/" }
        ]
    },
    {
        title: "Resources",
        links: [
            { label: "Developers", href: "/docs/developers/" },
            { label: "FAQ & Support", href: "/docs/faq/" },
            { label: "X", href: "https://x.com/JosJisToken" },
            { label: "Telegram", href: "https://t.me/josjis_token" },
            { label: "TikTok", href: "https://www.tiktok.com/@josjistoken" }
        ]
    }
];

function createFooterSection(section) {
    const links = section.links.map((link) => {
        const isExternal = link.href.startsWith("https://");

        return `
            <li>
                <a
                    href="${link.href}"
                    ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ""}
                >
                    ${link.label}
                    ${isExternal ? '<span aria-hidden="true">↗</span>' : ""}
                </a>
            </li>
        `;
    }).join("");

    return `
        <div class="docs-footer-column">
            <h3>${section.title}</h3>
            <ul>${links}</ul>
        </div>
    `;
}

function initializeDocsFooter() {
    const footerMount = document.querySelector("[data-josjis-footer]");

    if (!footerMount || footerMount.dataset.initialized === "true") {
        return;
    }

    footerMount.dataset.initialized = "true";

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
                        ${DOCS_FOOTER_SECTIONS.map(createFooterSection).join("")}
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
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeDocsFooter,
        { once: true }
    );
} else {
    initializeDocsFooter();
}
