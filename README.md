VectorShift Frontend Technical Assessment
Author: Abhinav N Devadiga
🚀 Overview

This project is my implementation of the VectorShift Frontend Technical Assessment.
It includes:

✔ Custom Node Abstraction System
✔ Five new custom nodes built from the abstraction
✔ Professional UI styling
✔ A dynamic Text Node with auto-resizing + variable handles
✔ Full drag & drop pipeline builder
✔ FastAPI backend integration for DAG validation
✔ Submit button returning num_nodes, num_edges, and is_dag

The result is a clean, extensible, and production-ready mini workflow builder.

📂 Project Structure
frontendinterview/
│
├── frontend/
│   ├── src/
│   │   ├── nodes/
│   │   │   ├── BaseNode.js
│   │   │   ├── inputNode.js
│   │   │   ├── outputNode.js
│   │   │   ├── llmNode.js
│   │   │   ├── textNode.js
│   │   │   ├── CustomNode1.js
│   │   │   ├── CustomNode2.js
│   │   │   ├── CustomNode3.js
│   │   │   ├── CustomNode4.js
│   │   │   ├── CustomNode5.js
│   │   ├── ui.js
│   │   ├── toolbar.js
│   │   ├── draggableNode.js
│   │   ├── pipelineSubmit.js
│   │   ├── store.js
│   │   └── index.js
│   └── package.json
│
├── backend/
│   ├── main.py
│   └── requirements.txt
│
└── README.md  ← You are here

🛠 How to Install & Run
1️⃣ Install Frontend
cd frontend
npm install
npm start


Your React app will start at:

👉 http://localhost:3000

2️⃣ Install Backend

Make sure you have Python 3.10+ installed.

cd backend
pip install -r requirements.txt
uvicorn main:app --reload


Backend will run at:

👉 http://127.0.0.1:8000

▶ How to Use
Drag & Drop Editor

Drag nodes from the left toolbar into the canvas

Move nodes freely

Connect blue (input) → green (output) handles

Text Node auto-expands as you type

Dynamic handles appear for variables written like:

Hello {{name}}, welcome to {{company}}

Submit Pipeline

Click Submit → Backend returns:

{
  num_nodes: X,
  num_edges: Y,
  is_dag: true/false
}


Displayed in a clean alert popup.

🎨 Styling Details

Modern dark UI inspired by VectorShift

Hover animations

Professional node cards

Colored connection handles (blue inputs, green outputs)

🧩 Features Implemented (Per Assessment Requirements)
✔ Part 1: Node Abstraction

All nodes extend a single BaseNode component

Five new custom nodes added

✔ Part 2: Styling

Toolbar, Canvas, Nodes completely redesigned

Responsive + consistent UI

✔ Part 3: Text Node Logic

Auto-growing textarea

Dynamic input handles for {{variables}}

✔ Part 4: Backend Integration

Frontend sends graph to /pipelines/parse

Backend returns:

Number of nodes

Number of edges

DAG validation

📬 Contact

Abhinav N Devadiga
If you need any clarification or want to review specific parts of the logic, feel free to reach out.