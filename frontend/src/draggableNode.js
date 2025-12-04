import React from "react";

export default function DraggableNode({ type, label }) {
  const onDragStart = (event) => {
    event.dataTransfer.setData("application/reactflow", type);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      draggable
      onDragStart={onDragStart}
      style={{
        padding: "10px 14px",
        background: "linear-gradient(135deg, #1e293b, #0f172a)",
        color: "#e2e8f0",
        borderRadius: 8,
        border: "1px solid rgba(255,255,255,0.08)",
        cursor: "grab",
        userSelect: "none",
        fontSize: 14,
        transition: "0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
        e.currentTarget.style.background =
          "linear-gradient(135deg, #334155, #1e293b)";
        e.currentTarget.style.boxShadow = "0px 4px 12px rgba(0,0,0,0.3)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.background =
          "linear-gradient(135deg, #1e293b, #0f172a)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {label}
    </div>
  );
}
