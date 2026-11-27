
// OjasMindTech - Website JavaScript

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

    const basePath = window.location.pathname.includes("/about/") ||
                     window.location.pathname.includes("/services/") ||
                     window.location.pathname.includes("/pricing/") ||
                     window.location.pathname.includes("/portfolio/") ||
                     window.location.pathname.includes("/contact/") ||
                     window.location.pathname.includes("/thank-you/")
                     ? "../"
                     : "./";

    await Promise.all([
        loadComponent(basePath + "components/header.html", "header-placeholder"),
        loadComponent(basePath + "components/footer.html", "footer-placeholder")
    ]);

    initializeNavigation();
    updateCopyrightYear();

}

initializeWebsite();
