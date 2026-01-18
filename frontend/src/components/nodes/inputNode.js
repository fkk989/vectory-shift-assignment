// inputNode.js

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { singleSource } from './handles';

export const InputNode = ({ id, data, selected }) => {
  const [currName, setCurrName] = useState("");
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      selected={selected}
      title={"Input"}
      handles={singleSource(id)}
      data={data}
    >
      <div className='node-children-wrapper'>
        <label className='node-childrens'>
          Value:
          <input
            className='node-input nodrag'
            type="text"
            value={currName}
            onChange={handleNameChange}
          />
        </label>
        <label className='node-childrens'>
          Type:
          <select value={inputType} onChange={handleTypeChange}>
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
    </BaseNode>

  );
}