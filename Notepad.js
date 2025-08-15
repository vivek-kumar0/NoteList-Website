const addNoteBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");
const toggleThemeBtn = document.getElementById("toggleTheme");
const searchInput = document.getElementById("search"); 
let notes = JSON.parse(localStorage.getItem("notes")) || [];
let darkMode = localStorage.getItem("darkMode") === "true";

// Apply dark mode on load
if (darkMode) {
  document.body.classList.add("dark");
}

// ===== Add 2 default notes if empty =====
if (notes.length === 0) {
  notes.push(
    {
      id: Date.now(),
      heading: "Welcome Note",
      content: "This is your first note. Edit or delete it.",
      date: new Date().toLocaleString()
    },
    {
      id: Date.now() + 1,
      heading: "Tip",
      content: "Click the Add Note button to create more notes!",
      date: new Date().toLocaleString()
    }
  );
  saveNotes();
}

// Add new note
addNoteBtn.addEventListener("click", () => {
  const newNote = {
    id: Date.now(),
    heading: "Untitled Heading",
    content: "",
    date: new Date().toLocaleString()
  };
  notes.push(newNote);
  saveNotes();
  renderNotes();
});

// Save notes to localStorage only
function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

// Render all notes (with optional filter)
function renderNotes(filter = "") {
  notesContainer.innerHTML = "";

  notes
    .filter(note => note.heading.toLowerCase().includes(filter.toLowerCase()))
    .forEach(note => {
      const card = document.createElement("div");
      card.className = `note-card${darkMode ? " dark" : ""}`;

      // Heading input
      const headingInput = document.createElement("input");
      headingInput.type = "text";
      headingInput.value = note.heading;
      headingInput.className = "note-title";
      headingInput.placeholder = "Heading";
      headingInput.style = "font-size: 1.2rem; font-weight: bold; width: 100%; margin-bottom: 8px;";
      headingInput.addEventListener("blur", () => {
        note.heading = headingInput.value;
        saveNotes();
      });

      // Paragraph textarea
      const contentTextarea = document.createElement("textarea");
      contentTextarea.value = note.content;
      contentTextarea.placeholder = "Write your paragraph here...";
      contentTextarea.style = "height: 100px; width: 100%; resize: vertical; padding: 8px; font-size: 1rem;";
      contentTextarea.addEventListener("blur", () => {
        note.content = contentTextarea.value;
        saveNotes();
      });

      // Footer section
      const footer = document.createElement("div");
      footer.className = "note-footer";

      const date = document.createElement("span");
      date.textContent = note.date;

      const buttons = document.createElement("div");
      buttons.className = "note-buttons";

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.className = "delete-btn";
      deleteBtn.onclick = () => {
        notes = notes.filter(n => n.id !== note.id);
        saveNotes();
        renderNotes(searchInput.value);
      };

      // Download button
      const downloadBtn = document.createElement("button");
      downloadBtn.textContent = "Download";
      downloadBtn.className = "download-btn";
      downloadBtn.onclick = () => {
        const blob = new Blob([note.heading + "\n\n" + note.content], { type: "text/plain" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `${note.heading}.txt`;
        link.click();
      };

      buttons.appendChild(deleteBtn);
      buttons.appendChild(downloadBtn);
      footer.appendChild(date);
      footer.appendChild(buttons);

      // Assemble card
      card.appendChild(headingInput);
      card.appendChild(contentTextarea);
      card.appendChild(footer);

      notesContainer.appendChild(card);
    });
}

// ===== SEARCH FUNCTION =====
searchInput.addEventListener("keyup", function () {
  renderNotes(this.value);
});

// Initial render
renderNotes();
