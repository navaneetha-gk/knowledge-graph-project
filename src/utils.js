export const searchNodes = (nodes, query) => {
    if (!query) return nodes;
    return nodes.filter((node) =>
        node.data.label.toLowerCase().includes(query.toLowerCase())
    );
};

export const getConnectedNodes = (nodeId, edges) => {
    return edges.filter((edge) => edge.source === nodeId || edge.target === nodeId);
};