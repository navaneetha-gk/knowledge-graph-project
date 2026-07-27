import React, { useState } from "react";
import ReactFlow, { Background, Controls, MiniMap } from "reactflow";
import "reactflow/dist/style.css";

import { nodes as initialNodes, edges as initialEdges } from "./sampleData";
import { searchNodes, getConnectedNodes } from "./utils";
import "./App.css";

function App() {
    const [nodes, setNodes] = useState(initialNodes);
    const [edges] = useState(initialEdges);
    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState(null);

    const handleSearch = (e) => {
        const value = e.target.value;
        setSearch(value);
        setNodes(searchNodes(initialNodes, value));
    };

    const handleNodeClick = (event, node) => {
        setSelected(node);
    };

    return (
        <div className="app">
            <h1>Knowledge Graph Explorer</h1>

            <div className="top">
                <p className="description">
                    Select a node to see its details and connections.
                </p>
                <textarea
                    placeholder="Search knowledge..."
                    value={search}
                    onChange={handleSearch}
                />
                <button onClick={() => setSelected(null)}>Reset</button>
            </div>

            <div className="graph-container">
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodeClick={handleNodeClick}
                    fitView
                >
                    <Background />
                    <Controls />
                    <MiniMap />
                </ReactFlow>
            </div>

            {selected ? (
                <div className="info-panel">
                    <h2>{selected.data.label}</h2>
                    <p>{selected.data.description}</p>
                    <h3>Connections:</h3>
                    {getConnectedNodes(selected.id, edges).map((edge) => (
                        <p key={edge.id}>
                            <strong>{edge.label}</strong>: {edge.source === selected.id ? edge.target : edge.source}
                        </p>
                    ))}
                </div>
            ) : (
                <h3 style={{marginTop: '20px'}}>Select a node to see info</h3>
            )}
        </div>
    );
}

export default App;