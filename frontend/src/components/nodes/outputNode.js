// outputNode.js
import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { singleTarget } from './handles';


export const OutputNode = ({ id, data, selected }) => {
  const [name, setName] = useState(
    data?.outputName || id.replace('customOutput-', 'output_')
  );
  const [type, setType] = useState(data?.outputType || 'Text');

  return (
    <BaseNode
      id={id}
      selected={selected}
      title="Output"
      handles={singleTarget(id)}
      data={data}
    >
      <label className='node-childrens'>
        Name:
        <input className='node-input nodrag' value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <br />
      <label className='node-childrens'>
        Type:
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="Text">Text</option>
          <option value="Image">Image</option>
        </select>
      </label>
    </BaseNode>
  );
};
