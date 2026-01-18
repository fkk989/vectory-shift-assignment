import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { llmHandles } from './handles';

export const LLMNode = ({ id, data, selected }) => {
  return (
    <BaseNode
      id={id}
      selected={selected}
      title="LLM"
      handles={llmHandles(id)}
      data={data}
    >
      <span>This is a LLM.</span>
    </BaseNode>
  );
};
