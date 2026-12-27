import { configReady } from "https://code.josjis.dev/config/config-loader.js";
import { mountHeader } from "https://code.josjis.dev/components/header.js";

export async function initializeDocsHeader() {
    const headerMount = document.querySelector("[data-josjis-header]");

    if (!headerMount) {
        return false;
    }

    if (headerMount.dataset.initialized === "true") {
        return true;
    }

    try {
        await configReady;

        const header = mountHeader(headerMount, {
            mode: "docs",
            replace: true
        });

        const searchLink = document.createElement("a");
        searchLink.className = "jj-navigation-link docs-header-search-link";
        searchLink.href = "/#docsSearchInput";
        searchLink.textContent = "Search";
        searchLink.setAttribute("aria-label", "Search documentation");

        const navigation = header.querySelector(".jj-main-navigation");

        if (navigation) {
            header.insertBefore(searchLink, navigation);
        } else {
            header.appendChild(searchLink);
        }

        headerMount.dataset.initialized = "true";
        return true;
    } catch (error) {
        console.error("[JosJis Documentation] Shared header initialization failed:", error);
        return false;
    }
}
