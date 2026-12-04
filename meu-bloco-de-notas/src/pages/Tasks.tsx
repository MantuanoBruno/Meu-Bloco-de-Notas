import { useState } from "react";
import type { FormEvent } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { Task } from "../types";

export default function Tasks() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);
  const [text, setText] = useState("");

  function addTask(e: FormEvent) {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    setTasks([
      ...tasks,
      { id: Date.now().toString(), text: clean, done: false },
    ]);
    setText("");
  }

  function toggleTask(id: string) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTask(id: string) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  return (
    <div>
      <form className="row" onSubmit={addTask}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nova tarefa..."
        />
        <button type="submit">Adicionar</button>
      </form>

      <ul className="list">
        {tasks.map((t) => (
          <li key={t.id}>
            <label className={t.done ? "done" : ""}>
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleTask(t.id)}
              />
              {t.text}
            </label>
            <button className="danger" onClick={() => deleteTask(t.id)}>
              ✕
            </button>
          </li>
        ))}
      </ul>
      {tasks.length === 0 && <p>Nenhuma tarefa ainda.</p>}
    </div>
  );
}
