export type Note = { id: string; title: string; content: string };
export type Task = { id: string; text: string; done: boolean };
export type AgendaEvent = {
  id: string;
  title: string;
  date: string;
  time: string;
};
export type WidgetBase = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number; // quanto maior, mais na frente
};

export type NoteWidget = WidgetBase & {
  kind: "note";
  title: string;
  content: string;
};
export type TaskWidget = WidgetBase & { kind: "tasks"; items: Task[] };
export type DrawingWidget = WidgetBase & {
  kind: "drawing";
  image: string | null;
};

export type BoardWidget = NoteWidget | TaskWidget | DrawingWidget;
