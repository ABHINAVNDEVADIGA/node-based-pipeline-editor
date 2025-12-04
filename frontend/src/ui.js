import React, { useCallback } from "react";
import ReactFlow, {
  addEdge,
  Background,
  Controls,
  useReactFlow,
  applyNodeChanges,
  applyEdgeChanges,
} from "reactflow";

import "reactflow/dist/style.css";

import Toolbar from "./toolbar";
import { runPipeline } from "./pipelineSubmit";

// Node Imports
import InputNode from "./nodes/inputNode";
import OutputNode from "./nodes/outputNode";
import LLMNode from "./nodes/llmNode";
import TextNode from "./nodes/textNode";
import CustomNode1 from "./nodes/CustomNode1";
import CustomNode2 from "./nodes/CustomNode2";
import CustomNode3 from "./nodes/CustomNode3";
import CustomNode4 from "./nodes/CustomNode4";
import CustomNode5 from "./nodes/CustomNode5";

const nodeTypes = {
  inputNode: InputNode,
  outputNode: OutputNode,
  llmNode: LLMNode,
  textNode: TextNode,
  custom1: CustomNode1,
  custom2: CustomNode2,
  custom3: CustomNode3,
  custom4: CustomNode4,
  custom5: CustomNode5,
};

export default function UI() {
  const [nodes, setNodes] = React.useState([]);
  const [edges, setEdges] = React.useState([]);

  const reactFlowInstance = useReactFlow();

  // Allow dragging over canvas
  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  // Drop logic with correct positioning
  const onDrop = useCallback(
    (event) => {
      event.preventDefault();

      const type = event.dataTransfer.getData("application/reactflow");
      if (!type) return;

      const flowBounds = event.target.getBoundingClientRect();

      const position = reactFlowInstance.project({
        x: event.clientX - flowBounds.left,
        y: event.clientY - flowBounds.top,
      });

      const newNode = {
        id: `${type}_${nodes.length + 1}`,
        type,
        position,
        data: { label: type },
      };

      setNodes((nds) => [...nds, newNode]);
    },
    [nodes, reactFlowInstance]
  );

  // Connect nodes with edges
  const onConnect = useCallback(
    (params) =>
      setEdges((eds) =>
        addEdge(
          {
            ...params,
            sourceHandle: params.sourceHandle,
            targetHandle: params.targetHandle,
          },
          eds
        )
      ),
    []
  );

  // Submit pipeline
  const handleSubmit = async () => {
    try {
      const res = await runPipeline(nodes, edges);
      alert(
        `Nodes: ${res.num_nodes}\nEdges: ${res.num_edges}\nDAG: ${res.is_dag}`
      );
    } catch (e) {
      alert("Backend Error: " + e);
    }
  };

  return (
    <div style={{ width: "100vw", height: "100vh", display: "flex" }}>
      {/* LEFT TOOLBAR */}
      <div
        style={{
          width: 220,
          background: "#111",
          padding: 12,
          borderRight: "2px solid #222",
          overflowY: "auto",
          color: "white",
        }}
      >
        <h3 style={{ color: "#61dafb", marginBottom: 12 }}>Nodes</h3>

        <Toolbar />

        <button
          onClick={handleSubmit}
          style={{
            marginTop: 20,
            width: "100%",
            padding: 12,
            background: "#1e88e5",
            color: "white",
            borderRadius: 6,
            border: "none",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.2s",
          }}
          onMouseEnter={(e) =>
            (e.target.style.background = "#42a5f5")
          }
          onMouseLeave={(e) =>
            (e.target.style.background = "#1e88e5")
          }
        >
          Submit
        </button>
      </div>

      {/* CANVAS */}
      <div style={{ flex: 1, background: "#0f0f0f" }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onConnect={onConnect}
          nodesDraggable={true}
          nodesConnectable={true}
          elementsSelectable={true}
          zoomOnScroll={true}
          zoomOnPinch={true}
          onNodesChange={(changes) =>
            setNodes((nds) => applyNodeChanges(changes, nds))
          }
          onEdgesChange={(changes) =>
            setEdges((eds) => applyEdgeChanges(changes, eds))
          }
        >
          <Background color="#333" gap={20} />
          <Controls style={{ background: "#222", color: "white" }} />
        </ReactFlow>
      </div>
    </div>
  );
}
