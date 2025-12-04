import React from "react";
import BaseNode from "./BaseNode";

export default function CustomNode4(props) {
  const data = {
    ...props.data,
    label: "Custom Node 4",
    inputs: props.data?.inputs ?? ["in"],
    outputs: props.data?.outputs ?? ["out"],
  };
  return <BaseNode {...props} data={data} />;
}
