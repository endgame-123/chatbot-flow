import { useState, useCallback, useRef } from 'react';
import ReactFlow, {
  ReactFlowProvider,
  addEdge,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  MiniMap
} from "reactflow";

import "reactflow/dist/style.css";

import TextNode from './components/TextNode';
import NodesPanel from './components/NodesPanel';
import Settings from './components/Settings';

const nodeTypes = { textNode: TextNode };

let nodeIdCounter = 1;

function FlowBuilder() {
  const reactFlowWrapper = useRef(null);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);
  const [saveMessage, setSaveMessage] = useState('');

  const onConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const type = event.dataTransfer.getData('application/reactflow');
      if (!type) return;

      const position = reactFlowInstance.screenToFlowPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const newNode = {
        id: `node_${nodeIdCounter++}`,
        type,
        position,
        data: { label: 'New message' },
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [reactFlowInstance, setNodes]
  );

  const onNodeClick = useCallback((event, node) => {
    setSelectedNode(node);
  }, []);

  const handleTextChange = (newText) => {
    setSelectedNode((prev) => ({
      ...prev,
      data: { ...prev.data, label: newText },
    }));

    setNodes((nds) =>
      nds.map((n) =>
        n.id === selectedNode?.id
          ? { ...n, data: { ...n.data, label: newText } }
          : n
      )
    );
  };

  const handleSave = () => {
    if (nodes.length > 1) {
      const connectedSources = new Set(edges.map((e) => e.source));
      const nodesWithoutEdge = nodes.filter((n) => !connectedSources.has(n.id));

      if (nodesWithoutEdge.length > 1) {
        setSaveMessage('More than 1 node has no incoming connection');
        setTimeout(() => setSaveMessage(''), 3000);
        return;
      }
    }

    setSaveMessage('Flow saved succesfully ');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>

      <div style={{
        height: '52px',
        background: '#f3f4f6',
        borderBottom: '1px solid #e5e7eb',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px'
      }}>
        <span style={{ fontWeight: 'bold', color: '#1f2937' }}>
         Chatbot Flow Builder
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {saveMessage && (
            <span>
              {saveMessage}
            </span>
          )}
          <button
            onClick={handleSave}
            style={{
              background: '#6366f1',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              padding: '8px 20px',
              cursor: 'pointer',
              fontWeight: 'bold',
              fontSize: '13px'
            }}
          >
            Save Changes
          </button>
        </div>
      </div>

      
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <NodesPanel />

        <div ref={reactFlowWrapper} style={{ flex: 1 }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onInit={setReactFlowInstance}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodeClick={onNodeClick}
            onPaneClick={() => setSelectedNode(null)}
            nodeTypes={nodeTypes}
            fitView
          >
            <Controls />
            <MiniMap />
            <Background variant="dots" gap={12} size={1} />
          </ReactFlow>
        </div>

        {selectedNode && (
          <Settings
            selectedNode={selectedNode}
            onTextChange={handleTextChange}
            onBack={() => setSelectedNode(null)}
          />
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <ReactFlowProvider>
      <FlowBuilder />
    </ReactFlowProvider>
  );
}

export default App;