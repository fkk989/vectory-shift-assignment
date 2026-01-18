import { BaseNode } from './BaseNode';
import { inOutHandles } from './handles';

export const TransformNode = ({ id, selected, data }) => {
    return (
        <BaseNode
            id={id}
            title="Transform"
            selected={selected}
            handles={inOutHandles(id)}
            data={data}
        >
            <div>Map / Filter / Format</div>
        </BaseNode>
    );
};
