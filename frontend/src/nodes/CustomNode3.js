import React from "react";
import BaseNode from "./BaseNode";

export default function CustomNode3(props) {
  const data = {
    ...props.data,
    label: "Custom Node 3",
    inputs: props.data?.inputs ?? [],
    outputs: props.data?.outputs ?? ["result"],
  };
  return <BaseNode {...props} data={data} />;
}
