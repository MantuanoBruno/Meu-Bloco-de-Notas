import { useState } from "react";
import type { MouseEvent } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import WidgetFrame from "./WidgetFrame";
import { DrawingBody, NoteBody, TaskBody } from "./widgets";
import type { BoardWidget } from "../types";

type Kind = BoardWidget["kind"];

const options: { kind: Kind; label: string }[] = [
  { kind: "note", label: "📝 Nota" },
  { kind: "tasks", label: "✅ Lista de tarefas" },
  { kind: "drawing", label: "🎨 Desenho" },
];

export default function Board() {
  const [widgets, setWidgets] = useLocalStorage<BoardWidget[]>("board", []);
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null);

  // Clique na área vazia: abre (ou fecha) o menu de criação
  function handleBoardClick(e: MouseEvent<HTMLDivElement>) {
    if (e.target !== e.currentTarget) return; // clicou em cima de um widget/menu
    if (menu) {
      setMenu(null);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    setMenu({
      x: e.clientX - rect.left + e.currentTarget.scrollLeft,
      y: e.clientY - rect.top + e.currentTarget.scrollTop,
    });
  }

  function createWidget(kind: Kind) {
    if (!menu) return;
    const { x, y } = menu;
    const id = Date.now().toString();

    setWidgets((prev) => {
      const z = prev.reduce((max, w) => Math.max(max, w.z), 0) + 1;
      const base = { id, x, y, z };
      let widget: BoardWidget;

      if (kind === "note") {
        widget = {
          ...base,
          w: 260,
          h: 220,
          kind: "note",
          title: "",
          content: "",
        };
      } else if (kind === "tasks") {
        widget = { ...base, w: 260, h: 240, kind: "tasks", items: [] };
      } else {
        widget = { ...base, w: 360, h: 300, kind: "drawing", image: null };
      }
      return [...prev, widget];
    });
    setMenu(null);
  }

  function updateWidget(id: string, changes: Partial<BoardWidget>) {
    setWidgets((prev) =>
      prev.map((w) => (w.id === id ? ({ ...w, ...changes } as BoardWidget) : w))
    );
  }

  function bringToFront(id: string) {
    setWidgets((prev) => {
      const top = Math.max(...prev.map((w) => w.z)) + 1;
      return prev.map((w) => (w.id === id ? { ...w, z: top } : w));
    });
  }

  function sendToBack(id: string) {
    setWidgets((prev) => {
      const bottom = Math.min(...prev.map((w) => w.z)) - 1;
      return prev.map((w) => (w.id === id ? { ...w, z: bottom } : w));
    });
  }

  function deleteWidget(id: string) {
    setWidgets((prev) => prev.filter((w) => w.id !== id));
  }

  return (
    <div className="board" onClick={handleBoardClick}>
      {widgets.length === 0 && !menu && (
        <div className="board-hint">
          Clique em qualquer lugar para criar algo
        </div>
      )}

      {widgets.map((w) => (
        <WidgetFrame
          key={w.id}
          widget={w}
          onChange={(c) => updateWidget(w.id, c)}
          onFront={() => bringToFront(w.id)}
          onBack={() => sendToBack(w.id)}
          onDelete={() => deleteWidget(w.id)}
        >
          {w.kind === "note" && (
            <NoteBody widget={w} onChange={(c) => updateWidget(w.id, c)} />
          )}
          {w.kind === "tasks" && (
            <TaskBody widget={w} onChange={(c) => updateWidget(w.id, c)} />
          )}
          {w.kind === "drawing" && (
            <DrawingBody widget={w} onChange={(c) => updateWidget(w.id, c)} />
          )}
        </WidgetFrame>
      ))}

      {menu && (
        <div className="board-menu" style={{ left: menu.x, top: menu.y }}>
          {options.map((o) => (
            <button key={o.kind} onClick={() => createWidget(o.kind)}>
              {o.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
