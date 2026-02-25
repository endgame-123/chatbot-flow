function Settings({ selectedNode, onTextChange, onBack }) {
  return (
    <div style={{
      width: '260px',
      borderLeft: '1px solid #e5e7eb',
      padding: '16px',
      background: '#f9fafb'
    }}>

      <button
        onClick={onBack}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          marginBottom: '12px',
          color: '#6366f1',
          fontSize: '13px'
        }}
      >
        Back
      </button>

      <h3 style={{ fontSize: '14px', marginBottom: '12px', color: '#374151' }}>
        Edit Message
      </h3>

      <label style={{ fontSize: '12px', color: '#6b7280' }}>Text</label>
      <textarea
        value={selectedNode?.data?.label || ''}
        onChange={(e) => onTextChange(e.target.value)}
        rows={4}
        style={{
          width: '100%',
          marginTop: '6px',
          padding: '8px',
          borderRadius: '6px',
          border: '1px solid #d1d5db',
          fontSize: '13px',
          resize: 'vertical',
          boxSizing: 'border-box'
        }}
      />
    </div>
  );
}

export default Settings;