function NodesPanel() {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div style={{
      width: '220px',
      borderRight: '1px solid #e5e7eb',
      padding: '16px',
      background: '#f9fafb'
    }}>
      <h3 style={{ marginBottom: '16px', fontSize: '14px', color: '#374151' }}>
        Nodes Panel
      </h3>

      <div
        onDragStart={(e) => onDragStart(e, 'textNode')}
        draggable
        style={{
          border: '1px solid #6366f1',
          borderRadius: '8px',
          padding: '10px 14px',
          cursor: 'grab',
          background: 'white',
          fontSize: '13px',
          textAlign: 'center',
          color: '#6366f1',
          userSelect: 'none'
        }}
      >
         Message Node
      </div>
    </div>
  );
}

export default NodesPanel;