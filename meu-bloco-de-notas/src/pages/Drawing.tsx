import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";

type CanvasPointerEvent = ReactPointerEvent<HTMLCanvasElement>;

export default function Drawing() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawing = useRef(false);
  const [color, setColor] = useState("#000000");
  const [size, setSize] = useState(4);
  const [eraser, setEraser] = useState(false);

  // Ao abrir: pinta o fundo de branco e carrega o desenho salvo (se existir)
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const saved = localStorage.getItem("drawing");
    if (saved) {
      const img = new Image();
      img.onload = () => ctx.drawImage(img, 0, 0);
      img.src = saved;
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
    ctx.strokeStyle = eraser ? "#ffffff" : color;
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
    localStorage.setItem("drawing", e.currentTarget.toDataURL());
  }

  function clearCanvas() {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    localStorage.setItem("drawing", canvas.toDataURL());
  }

  return (
    <div>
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
        width={900}
        height={600}
        className="canvas"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
      />
    </div>
  );
}
