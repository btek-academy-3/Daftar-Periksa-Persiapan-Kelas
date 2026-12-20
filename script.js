
const lists = document.getElementById("lists-container");
const undoButton = document.getElementById("undo-button");
const notification = document.getElementById("notification");

const history = [];
let nextId = 2;

function updateProgress(card) {
    const tasks = card.querySelectorAll(".task-checkbox");
    const completed = card.querySelectorAll(".task-checkbox:checked").length;

    card.querySelector(".completed-count").textContent =
        `${completed} dari ${tasks.length} selesai`;
}

function showNotification(text) {
    notification.textContent = text;
}

lists.addEventListener("change", function(event) {
    if (!event.target.matches(".task-checkbox")) return;

    history.push({
        checkbox: event.target,
        previous: !event.target.checked
    });

    undoButton.disabled = false;

    updateProgress(event.target.closest(".checklist-card"));

    showNotification(
        event.target.checked ? "Tugas berhasil diselesaikan!" : "Tugas dibatalkan."
    );
});

lists.addEventListener("click", function(event) {
    const button = event.target.closest("button");
    if (!button) return;

    const card = button.closest(".checklist-card");

    if (button.matches(".duplicate-button")) {
        const clone = card.cloneNode(true);

        clone.dataset.listId = nextId;
        clone.querySelector("h2").textContent = `Daftar Persiapan ${nextId++}`;

        clone.querySelectorAll(".task-checkbox").forEach(function(checkbox) {
            checkbox.checked = false;
        });

        updateProgress(clone);
        card.after(clone);

        showNotification("Daftar berhasil diduplikat!");
    }

    if (button.matches(".delete-button")) {
        card.remove();
        showNotification("Daftar berhasil dihapus!");
    }
});

undoButton.addEventListener("click", function() {
    while (history.length) {
        const last = history.pop();

        if (!last.checkbox.isConnected) continue;

        last.checkbox.checked = last.previous;
        updateProgress(last.checkbox.closest(".checklist-card"));

        undoButton.disabled = history.length === 0;
        showNotification("Perubahan berhasil dibatalkan!");
        return;
    }

    undoButton.disabled = true;
});

document.querySelectorAll(".checklist-card").forEach(updateProgress);
