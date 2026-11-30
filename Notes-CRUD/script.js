let notes = JSON.parse(localStorage.getItem("notes")) || [];

let editingNoteId = null;

const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const notesContainer = document.getElementById("notesContainer");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");
const saveBtn = document.getElementById("saveBtn");
const formTitle = document.getElementById("formTitle");

// Save notes in LocalStorage
function saveToLocalStorage() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

// Add or Update Note
function saveNote() {
    const title = noteTitle.value.trim();
    const content = noteContent.value.trim();

    if (title === "" || content === "") {
        alert("Please enter both title and content.");
        return;
    }

    if (editingNoteId !== null) {
        const note = notes.find(n => n.id === editingNoteId);

        note.title = title;
        note.content = content;

        editingNoteId = null;
        saveBtn.textContent = "Add Note";
        formTitle.textContent = "Create a New Note";
    } else {
        const newNote = {
            id: Date.now(),
            title: title,
            content: content,
            date: new Date().toLocaleDateString()
        };

        notes.push(newNote);
    }

    saveToLocalStorage();
    displayNotes();

    noteTitle.value = "";
    noteContent.value = "";
}

// Display Notes
function displayNotes(filteredNotes = notes) {
    notesContainer.innerHTML = "";

    if (filteredNotes.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    filteredNotes.forEach(note => {
        const noteCard = document.createElement("div");
        noteCard.className = "note-card";

        const title = document.createElement("h3");
        title.textContent = note.title;

        const content = document.createElement("p");
        content.textContent = note.content;

        const date = document.createElement("small");
        date.textContent = `Created: ${note.date}`;

        const actions = document.createElement("div");
        actions.className = "note-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.onclick = () => editNote(note.id);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => deleteNote(note.id);

        actions.append(editButton, deleteButton);
        noteCard.append(title, content, date, actions);

        notesContainer.appendChild(noteCard);
    });
}

// Edit Note
function editNote(id) {
    const note = notes.find(n => n.id === id);

    if (!note) return;

    noteTitle.value = note.title;
    noteContent.value = note.content;

    editingNoteId = id;

    saveBtn.textContent = "Update Note";
    formTitle.textContent = "Edit Your Note";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Delete Note
function deleteNote(id) {
    const confirmDelete = confirm("Are you sure you want to delete this note?");

    if (!confirmDelete) return;

    notes = notes.filter(note => note.id !== id);

    saveToLocalStorage();
    displayNotes();
}

// Search Notes
searchInput.addEventListener("input", function () {
    const searchText = this.value.toLowerCase().trim();

    const filteredNotes = notes.filter(note =>
        note.title.toLowerCase().includes(searchText) ||
        note.content.toLowerCase().includes(searchText)
    );

    displayNotes(filteredNotes);
});

// Display saved notes when page loads
displayNotes(); 