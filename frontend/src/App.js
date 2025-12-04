import React from "react";
import { ReactFlowProvider } from "reactflow";
import UI from "./ui";

export default function App() {
  return (
    <ReactFlowProvider>
      <UI />
    </ReactFlowProvider>
  );
}
