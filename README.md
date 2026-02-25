# Chatbot Flow Builder

A visual chatbot conversation flow builder built with React and React Flow.

## Live Demo
https://chatbot-flow-builder.vercel.app

## Features
- Drag and drop message nodes onto the canvas
- Connect nodes using source and target handles
- Edit node message text from the settings panel
- Flow validation before saving

## Tech Stack
- React.js
- React Flow 
- Vite

## Setup Instructions
```bash
git clone https://github.com/endgame-123/chatbot-flow.git
cd chatbot-flow-builder
npm install
npm run dev
```

## How to Use
1. Drag a "Message Node" from the left to the canvas.
2. Connect nodes using the circular handles.
3. Click on a node to edit its message from the settings panel.
4. Click "Save Changes" to validate the flow.
5. The app checks whether more than one node has no incoming connection.
