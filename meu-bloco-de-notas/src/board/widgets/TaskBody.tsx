import { useState } from "react";
import type { FormEvent } from "react";
import type { TaskWidget } from "../../types";

type TaskProps = {
  widget: TaskWidget;
  onChange: (changes: Partial<TaskWidget>) => void;
};

export function TaskBody({ widget, onChange }: TaskProps) {
  const [text, setText] = useState("");

  function addTask(e: FormEvent) {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    onChange({
      items: [
        ...widget.items,
        { id: Date.now().toString(), text: clean, done: false },
      ],
    });
    setText("");
  }

  function toggle(id: string) {
    onChange({
      items: widget.items.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      ),
    });
  }

  function remove(id: string) {
    onChange({ items: widget.items.filter((t) => t.id !== id) });
  }

  return (
    <div>
      <form className="row" onSubmit={addTask}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Nova tarefa..."
        />
      </form>
      <ul className="list">
        {widget.items.map((t) => (
          <li key={t.id}>
            <label className={t.done ? "done" : ""}>
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggle(t.id)}
              />
              {t.text}
            </label>
            <button className="danger" onClick={() => remove(t.id)}>
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
