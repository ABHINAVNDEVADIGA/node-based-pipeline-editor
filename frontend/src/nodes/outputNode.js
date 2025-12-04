import React from "react";
import BaseNode from "./BaseNode";

export default function OutputNode(props) {
  return (
    <BaseNode
      {...props}
      data={{
        ...props.data,
        label: "Output Node",
        inputs: ["final"],  // blue handle
        outputs: [],        // no output
      }}
    />
  );
}
