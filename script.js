document.addEventListener("DOMContentLoaded", () => {
    // Restore checkboxes
    document.querySelectorAll("input[type='checkbox']").forEach((checkbox) => {
        const saved = localStorage.getItem(checkbox.id);
        if (saved === "true") {
            checkbox.checked = true;
        }

        // Save checkbox state on change
        checkbox.addEventListener("change", () => {
            localStorage.setItem(checkbox.id, checkbox.checked);
        });
    });

    // Restore week expand/collapse state
    document.querySelectorAll(".week").forEach((week, index) => {
        const savedState = localStorage.getItem("week-open-" + index);
        const tasks = week.querySelector(".tasks");

        if (savedState === "true") {
            tasks.style.display = "block";
        } else {
            tasks.style.display = "none";
        }

        // Toggle week on click
        week.querySelector("h2").addEventListener("click", (e) => {
            e.stopPropagation();
            const isVisible = tasks.style.display === "block";
            tasks.style.display = isVisible ? "none" : "block";
            localStorage.setItem("week-open-" + index, !isVisible);
        });
    });
});
