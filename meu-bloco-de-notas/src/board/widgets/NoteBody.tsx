import type { NoteWidget } from "../../types";

type NoteProps = {
  widget: NoteWidget;
  onChange: (changes: Partial<NoteWidget>) => void;
};

export function NoteBody({ widget, onChange }: NoteProps) {
  return (
    <div className="w-note">
      <input
        value={widget.title}
        onChange={(e) => onChange({ title: e.target.value })}
        placeholder="Título"
      />
      <textarea
        value={widget.content}
        onChange={(e) => onChange({ content: e.target.value })}
        placeholder="Escreva aqui..."
      />
    </div>
  );
}
