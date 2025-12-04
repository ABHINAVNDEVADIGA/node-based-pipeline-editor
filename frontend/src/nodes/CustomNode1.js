import React from "react";
import BaseNode from "./BaseNode";

export default function CustomNode1(props) {
  const data = {
    ...props.data,
    label: "Custom Node 1",
    inputs: props.data?.inputs ?? ["in1"],
    outputs: props.data?.outputs ?? ["out1"],
  };
  return <BaseNode {...props} data={data} />;
}
