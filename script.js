
const themeButton = document.getElementById("themeButton");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

// Change theme
function toggleTheme() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

    } else {

        localStorage.setItem("theme", "light");

    }

    updateThemeButton();
}

// Update theme icon
function updateThemeButton() {

    if (document.body.classList.contains("dark")) {

        themeButton.textContent = "☀️";
        themeButton.title = "Switch to Light Mode";

    } else {

        themeButton.textContent = "🌙";
        themeButton.title = "Switch to Dark Mode";

    }
}

updateThemeButton();
