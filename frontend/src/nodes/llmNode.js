import React from "react";
import BaseNode from "./BaseNode";

export default function LLMNode(props) {
  return (
    <BaseNode
      {...props}
      data={{
        ...props.data,
        label: "LLM Node",
        inputs: ["prompt"],   // one blue input
        outputs: ["result"],  // one green output
      }}
    />
  );
}
