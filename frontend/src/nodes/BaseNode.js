import React from "react";
import { Handle, Position } from "reactflow";

export default function BaseNode({ id, data, children }) {
  const inputs = data.inputs || [];
  const outputs = data.outputs || [];

  return (
    <div
      style={{
        width: 290,
        padding: 12,
        background: "#0f172a",
        borderRadius: 12,
        border: "1px solid #1e293b",
        boxShadow: "0 4px 14px rgba(0,0,0,0.25)",
        position: "relative",
        color: "#e2e8f0",
        transition: "0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.03)";
        e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.45)";
        e.currentTarget.style.border = "1px solid #334155";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 4px 14px rgba(0,0,0,0.25)";
        e.currentTarget.style.border = "1px solid #1e293b";
      }}
    >
      {/* HEADER */}
      <div
        style={{
          background: "#1e293b",
          padding: "6px 10px",
          borderRadius: 8,
          marginBottom: 8,
          fontWeight: 600,
          fontSize: 15,
        }}
      >
        {data.label}
      </div>

      {/* CONTENT */}
      {children}

      {/* INPUT HANDLES */}
      {inputs.map((inp, idx) => (
        <Handle
          key={inp}
          type="target"
          position={Position.Left}
          id={`${id}-in-${inp}`}
          style={{
            top: 60 + idx * 22,
            background: "#3b82f6",
            width: 16,
            height: 16,
            borderRadius: "50%",
            transition: "0.2s",
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = "0 0 8px #3b82f6";
            e.target.style.transform = "scale(1.2)";
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = "none";
            e.target.style.transform = "scale(1)";
          }}
        />
      ))}

      {/* OUTPUT HANDLES */}
      {outputs.map((out, idx) => (
        <Handle
          key={out}
          type="source"
          position={Position.Right}
          id={`${id}-out-${out}`}
          style={{
            top: 60 + idx * 22,
            background: "#22c55e",
            width: 16,
            height: 16,
            borderRadius: "50%",
            transition: "0.2s",
          }}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = "0 0 8px #22c55e";
            e.target.style.transform = "scale(1.2)";
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = "none";
            e.target.style.transform = "scale(1)";
          }}
        />
      ))}
    </div>
  );
}
