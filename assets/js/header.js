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

    await configReady;
    mountHeader(headerMount, {
        mode: "docs",
        replace: true
    });

    headerMount.dataset.initialized = "true";
    return true;
}
