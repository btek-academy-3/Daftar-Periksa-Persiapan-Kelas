const checkboxes = document.querySelectorAll(".task-checkbox");
const completedCount = document.getElementById("completed-count");

function updateChecklist() {
    let completed = 0;

    checkboxes.forEach(function(checkbox) {
        const task = checkbox.closest(".task");

        if (checkbox.checked) {
            completed++;
            task.classList.add("completed");
        } else {
            task.classList.remove("completed");
        }
    });

    completedCount.textContent = `${completed} dari ${checkboxes.length} selesai`;
}

checkboxes.forEach(function(checkbox) {
    checkbox.addEventListener("change", updateChecklist);
});

updateChecklist();
