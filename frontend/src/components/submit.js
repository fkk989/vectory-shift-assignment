// submit.js

import { useStore } from "../store";

export const SubmitButton = () => {
    const { nodes, edges } = useStore((s) => ({
        nodes: s.nodes,
        edges: s.edges,
    }));

    const handleSubmit = async () => {
        if (!nodes?.length) {
            alert("Please add some nodes")
            return
        };

        try {
            const res = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ nodes, edges }),
            });

            const data = await res.json();

            alert(
                `Pipeline Summary\n\n` +
                `Nodes: ${data.num_nodes}\n` +
                `Edges: ${data.num_edges}\n` +
                `Is DAG: ${data.is_dag ? 'Yes ✅' : 'No ❌'}`
            );
        } catch (err) {
            alert('Failed to submit pipeline');
            console.error(err);
        }
    };

    return (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <button className="primary-button" style={{
                width: "100px",
                height: "40px",
                fontSize: "18px",
                borderRadius: "3px"
            }} onClick={(e) => {
                e.preventDefault();
                handleSubmit()
            }} type="submit">Submit</button>
        </div>
    );
}
