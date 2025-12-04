import React from "react";
import DraggableNode from "./draggableNode";

export default function Toolbar() {
  return (
    <div style={{ padding: 10 }}>
      <h3
        style={{
          fontSize: 15,
          marginBottom: 12,
          color: "#E2E8F0",
          fontWeight: 600,
        }}
      >
        Add Nodes
      </h3>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <DraggableNode type="inputNode" label="Input Node" />
        <DraggableNode type="outputNode" label="Output Node" />
        <DraggableNode type="llmNode" label="LLM Node" />
        <DraggableNode type="textNode" label="Text Node" />

        <DraggableNode type="custom1" label="Custom Node 1" />
        <DraggableNode type="custom2" label="Custom Node 2" />
        <DraggableNode type="custom3" label="Custom Node 3" />
        <DraggableNode type="custom4" label="Custom Node 4" />
        <DraggableNode type="custom5" label="Custom Node 5" />
      </div>
    </div>
  );
}
