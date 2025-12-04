import React, { useState } from "react";
import BaseNode from "./BaseNode";

export default function TextNode(props) {
  const [text, setText] = useState(props.data.text || "");

  // Detect variables {{var}}
  const extractVariables = (str) => {
    const regex = /\{\{\s*([a-zA-Z_][a-zA-Z0-9_]*)\s*\}\}/g;
    const vars = new Set();
    let match;
    while ((match = regex.exec(str)) !== null) vars.add(match[1]);
    return Array.from(vars);
  };

  const dynamicInputs = extractVariables(text);

  return (
    <BaseNode
      {...props}
      data={{
        ...props.data,
        label: "Text Node",

        // 👇 FIX: Always include 1 dedicated static input for InputNode
        // plus dynamic inputs if any
        inputs: ["input_from_inputNode", ...dynamicInputs],

        // 👇 FIX: Always include 1 output to connect into LLM node
        outputs: ["to_llm"],
      }}
    >
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          width: "100%",
          minHeight: 80,
          resize: "none",
          borderRadius: 6,
          padding: 6,
        }}
        placeholder="Type here... use {{var}} to add more handles"
      />
    </BaseNode>
  );
}
