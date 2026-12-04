import { useRef } from "react";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import type { BoardWidget, WidgetBase } from "../types";

const labels = { note: "📝 Nota", tasks: "✅ Tarefas", drawing: "🎨 Desenho" };

type Props = {
  widget: BoardWidget;
  onChange: (changes: Partial<WidgetBase>) => void;
  onFront: () => void;
  onBack: () => void;
  onDelete: () => void;
  children: ReactNode;
};

// Guarda de onde o gesto (arrastar ou redimensionar) começou
type Gesture = { px: number; py: number; a: number; b: number };

type PointerEv = ReactPointerEvent<HTMLDivElement>;

export default function WidgetFrame({
  widget,
  onChange,
  onFront,
  onBack,
  onDelete,
  children,
}: Props) {
  const drag = useRef<Gesture | null>(null);
  const resize = useRef<Gesture | null>(null);

  // ----- Arrastar (pela barra de cima) -----
  function startDrag(e: PointerEv) {
    if ((e.target as HTMLElement).closest("button")) return; // não arrasta ao clicar em botão
    drag.current = { px: e.clientX, py: e.clientY, a: widget.x, b: widget.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function moveDrag(e: PointerEv) {
    const d = drag.current;
    if (!d) return;
    onChange({
      x: Math.max(0, d.a + e.clientX - d.px),
      y: Math.max(0, d.b + e.clientY - d.py),
    });
  }

  function endDrag() {
    drag.current = null;
  }

  // ----- Redimensionar (pela alça do canto) -----
  function startResize(e: PointerEv) {
    resize.current = { px: e.clientX, py: e.clientY, a: widget.w, b: widget.h };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function moveResize(e: PointerEv) {
    const r = resize.current;
    if (!r) return;
    onChange({
      w: Math.max(180, r.a + e.clientX - r.px),
      h: Math.max(120, r.b + e.clientY - r.py),
    });
  }

  function endResize() {
    resize.current = null;
  }

  return (
    <div
      className="widget"
      style={{
        left: widget.x,
        top: widget.y,
        width: widget.w,
        height: widget.h,
        zIndex: widget.z,
      }}
    >
      <div
        className="widget-header"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <span className="widget-title">{labels[widget.kind]}</span>
        <button title="Trazer para frente" onClick={onFront}>
          ⬆
        </button>
        <button title="Enviar para trás" onClick={onBack}>
          ⬇
        </button>
        <button title="Apagar" className="danger" onClick={onDelete}>
          ✕
        </button>
      </div>

      <div className="widget-body">{children}</div>

      <div
        className="resize-handle"
        onPointerDown={startResize}
        onPointerMove={moveResize}
        onPointerUp={endResize}
        onPointerCancel={endResize}
      />
    </div>
  );
}
