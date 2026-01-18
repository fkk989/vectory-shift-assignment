import { useEffect, useState } from "react";
import { BaseNode } from "./BaseNode";
import { inOutHandles } from "./handles";
import { VariableSuggestionInput } from "../VariableSuggestionInput";


export const TextNode = ({ id, data, selected }) => {
  const [text, setText] = useState('');

  return (
    <BaseNode
      id={id}
      selected={selected}
      title="Text"
      handles={inOutHandles(id)}
      data={data}
      style={{
        width: "300px"
      }}
    >
      <VariableSuggestionInput
        nodeId={id}
        value={text}
        onChange={setText}
        inputType="textarea"
        placeholder={"Type {{ to insert variables"}
      />

    </BaseNode>
  );
};
