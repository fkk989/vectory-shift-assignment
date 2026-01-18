import { useEffect, useState } from 'react';
import { Handle } from 'reactflow';
import { Tooltip } from '../ToolTip';
import { useStore } from '../../store';



const selector = (state) => ({
    removeNode: state.removeNode,
});

export const BaseNode = ({
    id,
    title,
    data,
    selected = false,
    error = false,
    handles = [],
    children,
    ...props
}) => {
    const { removeNode } = useStore(selector)

    const [isDeleteConfirm, setIsDeleteConfirm] = useState(false)

    // reseting isDeleteConform to false after 3 seconds
    useEffect(() => {
        if (!isDeleteConfirm) return;

        const tId = setTimeout(() => {
            setIsDeleteConfirm(false);
        }, 3000);

        return () => clearTimeout(tId);
    }, [isDeleteConfirm]);

    return (
        <div style={props.style} className={`baseNode ${selected ? "selected" : ""}`}>
            {/* Handles */}
            {handles.map((h) => (
                <Handle
                    key={h.id}
                    id={h.id}
                    type={h.type}
                    position={h.position}
                    style={h.style}
                />
            ))}

            {/* Header */}
            <div className='node-header'>
                <div>
                    {title}
                </div>
                {/* remove node btn */}
                <Tooltip text={isDeleteConfirm ? "Confirm Delete" : "Delete node"}>
                    <button
                        className={`node-remove-btn ${isDeleteConfirm ? "delete-confirm" : ""}`}

                        onClick={(e) => {
                            if (!isDeleteConfirm) {
                                setIsDeleteConfirm(true)
                                return
                            }
                            removeNode(id)
                        }}
                    >X</button>
                </Tooltip>
            </div>

            <div style={{
                width: "93%",
                fontSize: 12,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: 'center'
            }}>
                {/* node unique name */}
                <div className='node-name'>{data?.name}</div>

                {/* Body */}
                <div className='node-children-container'>{children}</div>
            </div>
        </div>
    );
};
