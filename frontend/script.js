const API_URL = "/api/notes";

const noteForm = document.getElementById("noteForm");
const notesList = document.getElementById("notesList");
const message = document.getElementById("message");

// Fetch and display notes
async function loadNotes() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Unable to fetch notes");
    }

    const notes = await response.json();
    notesList.innerHTML = "";

    notes.forEach(note => {
      const noteElement = document.createElement("div");
      noteElement.className = "note";

      const heading = document.createElement("h3");
      heading.textContent = note.title;

      const paragraph = document.createElement("p");
      paragraph.textContent = note.content;

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Delete";
      deleteButton.className = "delete-button";

      deleteButton.addEventListener("click", () => {
        deleteNote(note.id);
      });

      noteElement.appendChild(heading);
      noteElement.appendChild(paragraph);
      noteElement.appendChild(deleteButton);

      notesList.appendChild(noteElement);
    });

  } catch (error) {
    message.textContent = "Unable to connect to the backend.";
  }
}

// Add a new note
noteForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const title = document.getElementById("title").value.trim();
  const content = document.getElementById("content").value.trim();

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title, content })
    });

    if (!response.ok) {
      throw new Error("Unable to add note");
    }

    message.textContent = "Note added successfully!";
    noteForm.reset();

    await loadNotes();

  } catch (error) {
    message.textContent = "Failed to add note. Please try again.";
  }
});

// Delete a note
async function deleteNote(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      throw new Error("Unable to delete note");
    }

    message.textContent = "Note deleted successfully!";
    await loadNotes();

  } catch (error) {
    message.textContent = "Failed to delete note.";
  }
}

// Load notes when page opens
loadNotes();
