import { BaseNode } from './BaseNode';
import { conditionHandles } from './handles';

export const ConditionNode = ({ id, selected ,data}) => {
    return (
        <BaseNode
            id={id}
            title="Condition"
            selected={selected}
            handles={conditionHandles(id)}
            data={data}
        >
            <div>True / False branch</div>
        </BaseNode>
    );
};
