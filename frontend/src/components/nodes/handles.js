import { Position } from 'reactflow';


// Single source handle (right)
export const singleSource = (id, suffix = 'out') => [
    {
        id: `${id}-out`,
        type: 'source',
        position: Position.Right,
        style: {},
    },
];

// Single target handle (left)
export const singleTarget = (id, suffix = 'in') => [
    {
        id: `${id}-${suffix}`,
        type: 'target',
        position: Position.Left,
        style: {},
    },
];

// Input + output (both)
export const inOutHandles = (id) => [
    ...singleTarget(id),
    ...singleSource(id),
];

// Condition handles (special)
export const conditionHandles = (id) => [
    ...singleTarget(id),
    {
        id: `${id}-true`,
        type: 'source',
        position: Position.Right,
        style: { top: '30%' },
    },
    {
        id: `${id}-false`,
        type: 'source',
        position: Position.Right,
        style: { top: '70%' },
    },
];

// LLMNode → custom 2 targets + 1 source
export const llmHandles = (id) => [
    {
        id: `${id}-system`,
        type: 'target',
        position: Position.Left,
        style: { top: '33%' },
    },
    {
        id: `${id}-prompt`,
        type: 'target',
        position: Position.Left,
        style: { top: '66%' },
    },
    {
        id: `${id}-response`,
        type: 'source',
        position: Position.Right,
    },
];

