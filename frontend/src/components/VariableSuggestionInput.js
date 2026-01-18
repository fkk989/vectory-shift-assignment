
import { useRef, useState } from 'react';
import { useStore } from '../store';
import { VARIABLE_CAPABILITY_CONFIG } from '../lib/nodeReistry';
import { AutoResizeTextarea } from './AutoResizeTextArea';

const selector = (state) => ({
    nodes: state.nodes,
    onConnect: state.onConnect,
});

export const VariableSuggestionInput = ({
    value,
    onChange,
    inputType,
    nodeId,
    placeholder,
}) => {
    const inputRef = useRef(null);
    const [isOpen, setIsOpen] = useState(false);
    const [selectedNode, setSelectedNode] = useState(null);

    const { nodes, onConnect } = useStore(selector);

    const handleInput = (e) => {
        const val = e.target.value;
        const caret = e.target.selectionStart;

        if (val.slice(caret - 2, caret) === '{{') {
            setIsOpen(true);
        } else if (isOpen) {
            setIsOpen(false);
            setSelectedNode(null);
        }

        onChange(val);
    };

    const connectNodes = (sourceNodeId) => {
        onConnect({
            source: sourceNodeId,
            sourceHandle: `${sourceNodeId}-out`,
            target: nodeId,
            targetHandle: `${nodeId}-in`,
        });
    };

    const insertVariable = (variable) => {
        const el = inputRef.current;
        if (!el) return;

        const caret = el.selectionStart;
        const before = value.slice(0, caret - 2);
        const after = value.slice(caret);

        onChange(`${before}{{ ${variable} }}${after}`);

        setIsOpen(false);
        setSelectedNode(null);

        requestAnimationFrame(() => el.focus());
    };

    // filter nodes which done not have variable options and also filter the current node
    const availableNodes = nodes.filter(
        (node) => VARIABLE_CAPABILITY_CONFIG[node.type] && node.id !== nodeId
    );

    return (
        <div className="node-children-wrapper" style={{ position: 'relative' }}>
            {inputType === 'input' && (
                <input
                    ref={inputRef}
                    className="node-input nodrag"
                    value={value}
                    onChange={handleInput}
                    placeholder={placeholder || 'Type {{ to insert variables'}
                />
            )}

            {inputType === 'textarea' && (
                <AutoResizeTextarea
                    ref={inputRef}
                    className="node-input nodrag"
                    value={value}
                    onChange={handleInput}
                    placeholder={placeholder || 'Type {{ to insert variables'}
                    maxHeight={100}
                />
            )}

            {isOpen && (
                <RenderSources
                    nodes={availableNodes}
                    selectedNode={selectedNode}
                    setSelectedNode={setSelectedNode}
                    insertVariable={insertVariable}
                    connectNodes={connectNodes}
                />
            )}
        </div>
    );
};


function RenderSources({
    nodes,
    selectedNode,
    setSelectedNode,
    insertVariable,
    connectNodes,
}) {

    if (!selectedNode) {
        return (
            <div className="variable-modal">
                <strong>Nodes</strong>
                {nodes.map((node) => (
                    <div
                        className='variable-modal-item'
                        key={node.id}
                        onClick={(e) => {
                            e.stopPropagation()
                            setSelectedNode(node)
                        }}
                    >
                        {node.id}
                    </div>
                ))}
            </div>
        );
    }

    const outputs =
        VARIABLE_CAPABILITY_CONFIG[selectedNode.type]?.outputs || [];

    return (
        <div className="variable-modal">
            <strong>{selectedNode.id}</strong>

            {outputs.map((output) => (
                <div
                    className='variable-modal-item'
                    key={output.key}
                    onClick={() => {
                        connectNodes(selectedNode.id);
                        insertVariable(`${selectedNode.id}.${output.key}`);
                    }}
                >
                    {output.label}
                </div>
            ))}

            <button className='primary-button' onClick={() => setSelectedNode(null)}>Back</button>
        </div>
    );
}
