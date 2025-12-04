import React from "react";
import BaseNode from "./BaseNode";

export default function InputNode(props) {
  return (
    <BaseNode
      {...props}
      data={{
        label: "Input Node",
        inputs: [],          // NO blue
        outputs: ["value"],  // ONE green
      }}
    />
  );
}
