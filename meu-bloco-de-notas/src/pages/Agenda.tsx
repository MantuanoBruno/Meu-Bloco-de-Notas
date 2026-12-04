import { useState } from "react";
import type { FormEvent } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { AgendaEvent } from "../types";

export default function Agenda() {
  const [events, setEvents] = useLocalStorage<AgendaEvent[]>("agenda", []);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  function addEvent(e: FormEvent) {
    e.preventDefault();
    const clean = title.trim();
    if (!clean || !date) return;
    setEvents([
      ...events,
      { id: Date.now().toString(), title: clean, date, time },
    ]);
    setTitle("");
    setTime("");
  }

  function deleteEvent(id: string) {
    setEvents(events.filter((ev) => ev.id !== id));
  }

  const sorted = [...events].sort((a, b) =>
    `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)
  );

  return (
    <div>
      <form className="row wrap" onSubmit={addEvent}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Compromisso..."
        />
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
        <button type="submit">Marcar</button>
      </form>

      <ul className="list">
        {sorted.map((ev) => (
          <li key={ev.id}>
            <span>
              <strong>{ev.date.split("-").reverse().join("/")}</strong>{" "}
              {ev.time} — {ev.title}
            </span>
            <button className="danger" onClick={() => deleteEvent(ev.id)}>
              ✕
            </button>
          </li>
        ))}
      </ul>
      {events.length === 0 && <p>Nada marcado ainda.</p>}
    </div>
  );
}
