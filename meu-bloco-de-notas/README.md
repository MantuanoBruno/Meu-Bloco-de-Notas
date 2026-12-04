# Meu Bloco de Notas

App web (React + TypeScript + Vite) com:

- **Quadro**: uma área livre. Clique em qualquer lugar para criar uma nota, uma lista de tarefas ou um desenho, depois arraste, redimensione e mude a ordem das camadas.
- **Notas**, **Tarefas**, **Agenda** e **Desenho**: páginas individuais para cada função.

Tudo é salvo no `localStorage` do navegador.

## Como rodar

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção (pasta dist/)
npm run lint
```

## Estrutura

```
src/
├── main.tsx              # ponto de entrada
├── App.tsx               # layout + navegação entre abas
├── types.ts              # tipos compartilhados
├── hooks/
│   └── useLocalStorage.ts
├── pages/                # abas simples
│   ├── Notes.tsx
│   ├── Tasks.tsx
│   ├── Agenda.tsx
│   └── Drawing.tsx
├── board/                # o Quadro com widgets livres
│   ├── Board.tsx
│   ├── WidgetFrame.tsx   # arrastar, redimensionar, camadas
│   └── widgets/
│       ├── NoteBody.tsx
│       ├── TaskBody.tsx
│       ├── DrawingBody.tsx
│       └── index.ts
└── styles/
    ├── index.css
    └── App.css
```
