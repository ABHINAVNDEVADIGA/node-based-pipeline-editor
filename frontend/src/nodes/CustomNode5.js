import React from "react";
import BaseNode from "./BaseNode";

export default function CustomNode5(props) {
  const data = {
    ...props.data,
    label: "Custom Node 5",
    inputs: props.data?.inputs ?? ["x"],
    outputs: props.data?.outputs ?? ["y"],
  };
  return <BaseNode {...props} data={data} />;
}
