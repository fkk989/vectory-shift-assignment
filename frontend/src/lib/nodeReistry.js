import { ApiNode } from "../components/nodes/ApiNode";
import { ConditionNode } from "../components/nodes/ConditionNode";
import { DelayNode } from "../components/nodes/DelayNode";
import { InputNode } from "../components/nodes/inputNode";
import { LLMNode } from "../components/nodes/llmNode";
import { OutputNode } from "../components/nodes/outputNode";
import { PromptNode } from "../components/nodes/PromptNode";
import { TextNode } from "../components/nodes/textNode";
import { TransformNode } from "../components/nodes/TransformNode";



export const NODE_REGISTRY = {
    customInput: {
        label: 'Input',
        component: InputNode,
        variableOutputs: [
            { key: 'value', label: 'Value' },
            { key: 'file', label: 'File' },
        ],
    },

    llm: {
        label: 'LLM',
        component: LLMNode,
        variableOutputs: [
            { key: 'response', label: 'Response' },
            { key: 'tokens-left', label: 'Tokens left' },
        ],
    },

    customOutput: {
        label: 'Output',
        component: OutputNode,
    },

    text: {
        label: 'Text',
        component: TextNode,
        variableOutputs: [
            { key: 'value', label: 'Value' },

        ],
    },

    prompt: {
        label: 'Prompt',
        component: PromptNode,
    },

    transform: {
        label: 'Transform',
        component: TransformNode,
    },

    api: {
        label: 'API',
        component: ApiNode,
    },

    condition: {
        label: 'Condition',
        component: ConditionNode,
    },

    delay: {
        label: 'Delay',
        component: DelayNode,
    },
}


export const nodeTypes = Object.fromEntries(
    Object.entries(NODE_REGISTRY).map(([type, def]) => [
        type,
        def.component,
    ])
);

export const NODE_DEFINITIONS = Object.entries(NODE_REGISTRY).map(
    ([type, def]) => ({
        type,
        label: def.label,
    })
);


export const VARIABLE_CAPABILITY_CONFIG = Object.fromEntries(
    Object.entries(NODE_REGISTRY)
        .filter(([, def]) => def?.variableOutputs)
        .map(([type, def]) => [
            type,
            {
                label: def.label,
                outputs: def.variableOutputs,
            },
        ])
);
