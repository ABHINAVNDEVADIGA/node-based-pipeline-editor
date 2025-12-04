import React from "react";
import BaseNode from "./BaseNode";

export default function CustomNode2(props) {
  const data = {
    ...props.data,
    label: "Custom Node 2",
    inputs: props.data?.inputs ?? ["a"],
    outputs: props.data?.outputs ?? ["b"],
  };
  return <BaseNode {...props} data={data} />;
}
