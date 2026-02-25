import { Handle, Position } from 'reactflow';

function TextNode({ data, selected }) {
  return (
    <div style={{
      border: selected ? '2px solid #6366f1' : '1px solid #ddd',
      borderRadius: '8px',
      background: 'white',
      minWidth: '180px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    }}>

      <div style={{
        background: '#b2f5ea',
        padding: '6px 12px',
        borderRadius: '8px 8px 0 0',
        fontSize: '12px',
        fontWeight: 'bold',
        display: 'flex',
        alignItems: 'center',
        gap: '6px'
      }}>
        Send Message
      </div>

      <div style={{ padding: '10px 12px', fontSize: '13px', color: '#333' }}>
        {data.label || 'Enter message'}
      </div>

      <Handle type="target" position={Position.Left} />

      <Handle type="source" position={Position.Right} />
    </div>
  );
}

export default TextNode;