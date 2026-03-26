import React, { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/notes";

function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");

  // Fetch notes
  const fetchNotes = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Add note
  const addNote = async () => {
    if (!text) return alert("Enter something");

    await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });

    setText("");
    fetchNotes();
  };

  // Delete note
  const deleteNote = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    fetchNotes();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notes App (MERN)</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter note"
      />
      <button onClick={addNote}>Add</button>

      <ul>
        {notes.map((note) => (
          <li key={note._id}>
            {note.text}
            <button onClick={() => deleteNote(note._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;