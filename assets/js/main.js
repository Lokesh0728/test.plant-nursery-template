// WAIT UNTIL PAGE LOADS

document.addEventListener("DOMContentLoaded", function () {
  // HTML TAG

  const htmlTag = document.documentElement;

  // =========================
  // THEME MODE
  // =========================

  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");

  // LOAD SAVED THEME

  const savedTheme = localStorage.getItem("theme") || "dark";

  htmlTag.setAttribute("data-bs-theme", savedTheme);

  // UPDATE THEME ICON

  function updateThemeIcon(theme) {
    if (!themeIcon) return;

    if (theme === "dark") {
      themeIcon.classList.remove("fa-sun");
      themeIcon.classList.add("fa-moon");
    } else {
      themeIcon.classList.remove("fa-moon");
      themeIcon.classList.add("fa-sun");
    }
  }

  updateThemeIcon(savedTheme);

  // THEME TOGGLE CLICK

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const currentTheme = htmlTag.getAttribute("data-bs-theme");

      const newTheme = currentTheme === "dark" ? "light" : "dark";

      htmlTag.setAttribute("data-bs-theme", newTheme);

      localStorage.setItem("theme", newTheme);

      updateThemeIcon(newTheme);
    });
  }

  // =========================
  // RTL MODE
  // =========================

  const rtlToggle = document.getElementById("rtlToggle");

  // LOAD SAVED DIRECTION

  const savedDirection = localStorage.getItem("direction") || "ltr";

  htmlTag.setAttribute("dir", savedDirection);

  // UPDATE RTL BUTTON TEXT

  function updateRTLButton(direction) {
    if (!rtlToggle) return;

    rtlToggle.innerText = direction === "rtl" ? "LTR" : "RTL";
  }

  updateRTLButton(savedDirection);

  // RTL TOGGLE CLICK

  if (rtlToggle) {
    rtlToggle.addEventListener("click", function () {
      const currentDirection = htmlTag.getAttribute("dir");

      const newDirection = currentDirection === "ltr" ? "rtl" : "ltr";

      htmlTag.setAttribute("dir", newDirection);

      localStorage.setItem("direction", newDirection);

      updateRTLButton(newDirection);
    });
  }

  // =========================
  // BOOKING FORM
  // =========================

  const eventForm = document.getElementById("eventForm");

  if (eventForm) {
    eventForm.addEventListener("submit", function (e) {
      e.preventDefault();

      alert("Booking request submitted successfully!");

      this.reset();
    });
  }
});
