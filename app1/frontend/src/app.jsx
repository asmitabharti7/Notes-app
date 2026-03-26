import {useEffect, useState } from "react";
import React from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000");
const API = "http://localhost:5000/notes";

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  const getNotes = async () => {
    const res = await fetch(API);
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    getNotes();

    socket.on("notesUpdated", (data) => {
      setNotes(data);
    });
  }, []);

  const handleSubmit = async () => {
    if (editId) {
      await fetch(`${API}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
      setEditId(null);
    } else {
      await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, content }),
      });
    }

    setTitle("");
    setContent("");
  };

  const handleDelete = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
  };

  const handleEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditId(note._id);
  };

  return (
    <div className="container">
      <h1>Realtime Notes App</h1>

      <div className="main">
        <div className="left">
          <input
            placeholder="Enter Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Write something..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button onClick={handleSubmit}>
            {editId ? "Update Note" : "Add Note"}
          </button>
        </div>

        <div className="right">
          {notes.map((note) => (
            <div className="card" key={note._id}>
              <h3>{note.title}</h3>
              <p>{note.content}</p>

              <div className="btns">
                <button onClick={() => handleEdit(note)}>EDIT</button>
                <button onClick={() => handleDelete(note._id)}>
                  DELETE
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;