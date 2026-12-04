import { useState } from "react";
import Board from "./board/Board";
import Notes from "./pages/Notes";
import Tasks from "./pages/Tasks";
import Agenda from "./pages/Agenda";
import Drawing from "./pages/Drawing";
import "./styles/App.css";

type Tab = "board" | "notes" | "tasks" | "agenda" | "drawing";

const tabs: { id: Tab; icon: string; label: string }[] = [
  { id: "board", icon: "🧩", label: "Quadro" },
  { id: "notes", icon: "📝", label: "Notas" },
  { id: "tasks", icon: "✅", label: "Tarefas" },
  { id: "agenda", icon: "📅", label: "Agenda" },
  { id: "drawing", icon: "🎨", label: "Desenho" },
];

function App() {
  const [tab, setTab] = useState<Tab>("board");
  const current = tabs.find((t) => t.id === tab);

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="workspace">📓 Meu Workspace</div>
        <nav className="nav">
          {tabs.map((t) => (
            <button
              key={t.id}
              className={t.id === tab ? "nav-item active" : "nav-item"}
              onClick={() => setTab(t.id)}
            >
              <span className="icon">{t.icon}</span>
              {t.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className={tab === "board" ? "content full" : "content"}>
        {tab !== "board" && (
          <h1 className="page-title">
            <span>{current?.icon}</span> {current?.label}
          </h1>
        )}

        {tab === "board" && <Board />}
        {tab === "notes" && <Notes />}
        {tab === "tasks" && <Tasks />}
        {tab === "agenda" && <Agenda />}
        {tab === "drawing" && <Drawing />}
      </main>
    </div>
  );
}

export default App;
