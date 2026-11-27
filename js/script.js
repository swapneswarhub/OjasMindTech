
// OjasMindTech - Website JavaScript

// Website Base Path
const SITE_BASE = window.location.hostname === "swapneswarhub.github.io"
    ? "/OjasMindTech"
    : "";

// Convert Root-Relative Paths for GitHub Pages
function updateWebsitePaths(container = document) {

    const elements = container.querySelectorAll("[href], [src], [action]");

    elements.forEach(function (element) {

        ["href", "src", "action"].forEach(function (attribute) {

            const value = element.getAttribute(attribute);

            if (value && value.startsWith("/") && !value.startsWith("//")) {
                element.setAttribute(attribute, SITE_BASE + value);
            }

        });

    });

}

// Load Shared Header and Footer
async function loadComponent(filePath, placeholderId) {

    const placeholder = document.getElementById(placeholderId);

    if (!placeholder) return;

    try {

        const response = await fetch(filePath);

        if (!response.ok) {
            throw new Error(`Unable to load ${filePath}`);
        }

        placeholder.innerHTML = await response.text();

        updateWebsitePaths(placeholder);

    } catch (error) {

        console.error("Component loading error:", error);

    }

}

// Initialize Mobile Navigation
function initializeNavigation() {

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (!menuToggle || !navMenu) return;

    // Highlight Current Page
    const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach(function (link) {

        const linkPath = new URL(link.href).pathname.replace(/\/+$/, "") || "/";

        if (linkPath === currentPath) {
            link.classList.add("active");
        }

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

    // Mobile Menu Toggle
    menuToggle.addEventListener("click", function () {

        const isOpen = navMenu.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}

// Automatically Update Copyright Year
function updateCopyrightYear() {

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

}

// Load Components and Initialize Website
async function initializeWebsite() {

    // Adjust Root-Relative Paths in the Current Page
    updateWebsitePaths();

    const isNestedPage = [
        "/about/",
        "/services/",
        "/pricing/",
        "/portfolio/",
        "/contact/",
        "/thank-you/"
    ].some(function (page) {
        return window.location.pathname.includes(page);
    });

    const basePath = isNestedPage ? "../" : "./";

    await Promise.all([

        loadComponent(
            basePath + "components/header.html",
            "header-placeholder"
        ),

        loadComponent(
            basePath + "components/footer.html",
            "footer-placeholder"
        )

    ]);

    initializeNavigation();
    updateCopyrightYear();

}

initializeWebsite();
