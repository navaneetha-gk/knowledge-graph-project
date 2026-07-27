export const nodes = [
    { 
        id: '1', 
        data: { label: 'React', description: 'A library for building web UIs.' }, 
        position: { x: 250, y: 5 },
        style: { background: '#2563eb', color: '#fff' }
    },
    { 
        id: '2', 
        data: { label: 'Node.js', description: 'A JS runtime for server-side code.' }, 
        position: { x: 100, y: 150 } 
    },
    { 
        id: '3', 
        data: { label: 'Knowledge Graph', description: 'A network of linked data.' }, 
        position: { x: 400, y: 150 } 
    },
];

export const edges = [
    { id: 'e1-2', source: '1', target: '2', label: 'runs on' },
    { id: 'e1-3', source: '1', target: '3', label: 'displays' },
];