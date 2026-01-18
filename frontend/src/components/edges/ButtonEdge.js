import { useEffect, useState } from 'react';
import {
    BaseEdge,
    EdgeLabelRenderer,
    getBezierPath,
    useReactFlow,
} from 'reactflow';
import { Tooltip } from '../ToolTip';

export function ButtonEdge({
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    style = {},
    markerEnd,
}) {
    const [isDeleteConfirm, setIsDeleteConfirm] = useState(false)

    const [edgePath, labelX, labelY] = getBezierPath({
        sourceX,
        sourceY,
        sourcePosition,
        targetX,
        targetY,
        targetPosition,
    });

    const { setEdges } = useReactFlow();

    const onEdgeClick = (e) => {
        e.stopPropagation();
        if (!isDeleteConfirm) {
            setIsDeleteConfirm(true)
            return
        }
        setEdges((edges) => edges.filter((edge) => edge.id !== id));
    };

    // reseting isDeleteConform to false after 3 seconds
    useEffect(() => {
        if (!isDeleteConfirm) return;

        const tId = setTimeout(() => {
            setIsDeleteConfirm(false);
        }, 3000);

        return () => clearTimeout(tId);
    }, [isDeleteConfirm]);


    return (
        <>
            <BaseEdge path={edgePath} markerEnd={markerEnd} style={style} />
            <EdgeLabelRenderer>
                <div
                    className="button-edge__label nodrag nopan"
                    style={{
                        transform: `translate(-50%, -50%) translate(${labelX}px,${labelY}px)`,
                        borderColor: isDeleteConfirm ? "red" : "#9b9ce0",
                        color: isDeleteConfirm ? "red" : "#9b9ce0"
                    }}
                >
                    <Tooltip text={isDeleteConfirm ? "Confirm Delete" : "Delete edge"}>
                        <button className="button-edge__button" onClick={(e) => onEdgeClick(e)}>
                            ×
                        </button>
                    </Tooltip>
                </div>
            </EdgeLabelRenderer>
        </>
    );
}
