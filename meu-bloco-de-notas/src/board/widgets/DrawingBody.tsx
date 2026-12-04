import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import type { DrawingWidget } from "../../types";

type DrawProps = {
  widget: DrawingWidget;
  onChange: (changes: Partial<DrawingWidget>) => void;
};

type CanvasPointerEvent = ReactPointerEvent<HTMLCanvasElement>;

export function DrawingBody({ widget, onChange }: DrawProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const initialImage = useRef(widget.image); // só precisamos da imagem ao abrir
  const [color, setColor] = useState("#000000");
  const [size, setSize] = useState(3);
  const [eraser, setEraser] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (initialImage.current) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0);
      img.src = initialImage.current;
    }
  }, []);

  function getPoint(e: CanvasPointerEvent) {
    const canvas = e.currentTarget;
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height),
    };
  }

  function start(e: CanvasPointerEvent) {
    const ctx = e.currentTarget.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPoint(e);
    isDrawing.current = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineWidth = size;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.globalCompositeOperation = eraser ? "destination-out" : "source-over";
    ctx.strokeStyle = color;
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function move(e: CanvasPointerEvent) {
    if (!isDrawing.current) return;
    const ctx = e.currentTarget.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function end(e: CanvasPointerEvent) {
    if (!isDrawing.current) return;
    isDrawing.current = false;
    onChange({ image: e.currentTarget.toDataURL() });
  }

  function clearCanvas() {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    onChange({ image: canvas.toDataURL() });
  }

  return (
    <div className="w-draw">
      <div className="row wrap">
        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
        <input
          type="range"
          min={1}
          max={30}
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
        />
        <button
          className={eraser ? "active" : ""}
          onClick={() => setEraser(!eraser)}
        >
          Borracha
        </button>
        <button className="danger" onClick={clearCanvas}>
          Limpar
        </button>
      </div>
      <canvas
        ref={canvasRef}
        width={600}
        height={400}
        className="w-canvas"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
      />
    </div>
  );
}
