// toolbar.js

import { NODE_DEFINITIONS } from '../lib/nodeReistry';
import { DraggableNode } from './draggableNode';


export const PipelineToolbar = () => {

    return (
        <div style={{ padding: '10px' }}>
            <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {NODE_DEFINITIONS.map(({ label, type }) => <DraggableNode key={type} type={type} label={label} />)}
            </div>
        </div>
    );
};
