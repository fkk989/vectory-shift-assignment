import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { inOutHandles } from './handles';

export const DelayNode = ({ id, selected, data }) => {
    const [seconds, setSeconds] = useState(5);

    return (
        <BaseNode
            id={id}
            title="Delay"
            selected={selected}
            handles={inOutHandles(id)}
            data={data}
        >
            <input
                className='node-input nodrag'
                type="number"
                min={0}
                value={seconds}
                onChange={(e) => setSeconds(e.target.value)}
            />
            <span> seconds</span>
        </BaseNode>
    );
};
