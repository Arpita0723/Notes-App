
const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn");

// Load saved notes
function showNotes() {
    notesContainer.innerHTML = localStorage.getItem("notes") || "";
}

// Save notes
function updateStorage() {
    localStorage.setItem("notes", notesContainer.innerHTML);
}

// Create a new note
createBtn.addEventListener("click", () => {

    let note = document.createElement("div");
    note.className = "note-card";

    let inputBox = document.createElement("p");
    inputBox.className = "input-box";
    inputBox.contentEditable = "true";
    inputBox.setAttribute("data-placeholder", "Write your note here...");

    let deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "🗑️";
    deleteBtn.contentEditable = "false";
    deleteBtn.title = "Delete note";

    note.appendChild(inputBox);
    note.appendChild(deleteBtn);

    notesContainer.appendChild(note);

    updateStorage();

    inputBox.focus();
});

// Save whenever a note is edited
notesContainer.addEventListener("input", (e) => {
    if (e.target.classList.contains("input-box")) {
        updateStorage();
    }
});

// Delete a note
notesContainer.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete-btn")) {
        e.target.parentElement.remove();
        updateStorage();
    }
});

// Display saved notes on page load
showNotes();
