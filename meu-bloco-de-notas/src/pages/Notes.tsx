import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { Note } from "../types";

export default function Notes() {
  const [notes, setNotes] = useLocalStorage<Note[]>("notes", []);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selected = notes.find((n) => n.id === selectedId) ?? null;

  function addNote() {
    const note: Note = {
      id: Date.now().toString(),
      title: "Nova nota",
      content: "",
    };
    setNotes([note, ...notes]);
    setSelectedId(note.id);
  }

  function updateNote(changes: Partial<Note>) {
    setNotes(
      notes.map((n) => (n.id === selectedId ? { ...n, ...changes } : n))
    );
  }

  function deleteNote() {
    setNotes(notes.filter((n) => n.id !== selectedId));
    setSelectedId(null);
  }

  return (
    <div className="notes">
      <aside className="notes-list">
        <button onClick={addNote}>+ Nova nota</button>
        {notes.map((n) => (
          <div
            key={n.id}
            className={n.id === selectedId ? "note-item active" : "note-item"}
            onClick={() => setSelectedId(n.id)}
          >
            {n.title || "Sem título"}
          </div>
        ))}
      </aside>

      <section className="note-editor">
        {selected ? (
          <>
            <input
              value={selected.title}
              onChange={(e) => updateNote({ title: e.target.value })}
              placeholder="Título"
            />
            <textarea
              value={selected.content}
              onChange={(e) => updateNote({ content: e.target.value })}
              placeholder="Escreva sua nota..."
            />
            <button className="danger" onClick={deleteNote}>
              Apagar nota
            </button>
          </>
        ) : (
          <p>Selecione ou crie uma nota.</p>
        )}
      </section>
    </div>
  );
}
