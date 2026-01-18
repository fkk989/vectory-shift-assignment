import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { inOutHandles } from './handles';

export const ApiNode = ({ id, selected, data }) => {
    const [url, setUrl] = useState('');

    return (
        <BaseNode
            id={id}
            title="API Call"
            selected={selected}
            handles={inOutHandles(id)}
            data={data}
        >
            <input
                className='node-input nodrag'
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://api.example.com"
            />
        </BaseNode>
    );
};
