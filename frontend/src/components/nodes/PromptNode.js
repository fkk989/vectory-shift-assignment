import { useState } from 'react';
import { BaseNode } from './BaseNode';
import { inOutHandles } from './handles';
import { VariableSuggestionInput } from '../VariableSuggestionInput';

export const PromptNode = ({ id, selected, data }) => {
    const [prompt, setPrompt] = useState('');

    return (
        <BaseNode
            id={id}
            title="Prompt"
            selected={selected}
            handles={inOutHandles(id)}
            data={data}
            style={{
                width: "300px"
            }}
        >

            <VariableSuggestionInput
                nodeId={id}
                value={prompt}
                onChange={setPrompt}
                inputType="textarea"
                placeholder="Write prompt..."
            />

        </BaseNode>
    );
};
