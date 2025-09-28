// ===== NAVIGATION FUNCTIONALITY =====
const subNav = document.getElementById("subNav");
const toggleBtn = document.getElementById("toggleSubNav");
const subNavTitle = document.getElementById("subNavTitle");

// Toggle SubNav collapse
toggleBtn.addEventListener("click", () => {
    subNav.classList.toggle("collapsed");
    const icon = toggleBtn.querySelector("i");
    if (subNav.classList.contains("collapsed")) {
        icon.classList.replace("fa-angle-left", "fa-angle-right");
    } else {
        icon.classList.replace("fa-angle-right", "fa-angle-left");
    }
});

// Accordion toggle for items with children
document.querySelectorAll(".sub-category-content li.has-children").forEach(item => {
    const arrow = item.querySelector(".arrow");

    item.addEventListener("click", (e) => {
        // Only toggle if clicked on the main li or its div/arrow
        if (!item.contains(e.target)) return;
        const submenu = item.nextElementSibling;
        if (submenu && submenu.classList.contains("sub-category-content")) {
            submenu.classList.toggle("open");
            item.classList.toggle("active");

            if (item.classList.contains("active")) {
                arrow.classList.replace("fa-chevron-down", "fa-chevron-up");
            } else {
                arrow.classList.replace("fa-chevron-up", "fa-chevron-down");
            }
        }

        e.stopPropagation();
    });
});

// Main navigation switching
document.querySelectorAll(".main-nav button:not(#theme-toggle)").forEach(button => {
    button.addEventListener("click", () => {
        // Remove active from all main buttons
        document.querySelectorAll(".main-nav button").forEach(btn => btn.classList.remove("active"));

        // Activate clicked button
        button.classList.add("active");

        const section = button.getAttribute("data-section");
        subNavTitle.textContent = section.charAt(0).toUpperCase() + section.slice(1);

        // Hide all categories
        document.querySelectorAll(".category").forEach(cat => cat.classList.remove("active"));

        // Show the selected category
        const targetCategory = document.querySelector(`.category[data-nav="${section}"]`);
        if (targetCategory) {
            targetCategory.classList.add("active");
            const firstItem = targetCategory.querySelector(".sub-category-content li:not(.has-children)");
            if (firstItem) {
                targetCategory.querySelectorAll(".sub-category-content li").forEach(li => li.classList.remove("active"));
                firstItem.classList.add("active");
            }
        }
    });
});

// Sub navigation item selection
document.querySelectorAll(".sub-category-content li").forEach(item => {
    item.addEventListener("click", (e) => {
        if (item.classList.contains("has-children")) return;

        const category = item.closest(".category");

        category.querySelectorAll(".sub-category-content li:not(.has-children)").forEach(li => {
            li.classList.remove("active");
        });

        // Activate clicked item
        item.classList.add("active");
    });
});

// Initialize UI
document.addEventListener("DOMContentLoaded", () => {
    const defaultItem = document.querySelector('.category.active .sub-category-content li:not(.has-children)');
    if (defaultItem) defaultItem.classList.add('active');
});

// ===== THEME FUNCTIONALITY =====
const themeToggleBtn = document.getElementById('theme-toggle');
// Toggle theme
themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
});