import React from 'react';

const HelloWorld = () => {
  return (
    <div style={{
      padding: '20px',
      backgroundColor: '#4CAF50',
      color: 'white',
      borderRadius: '8px',
      textAlign: 'center',
      margin: '10px 0'
    }}>
      <h2>Hello World!</h2>
      <p>Este componente vem do Remote App (porta 3001)</p>
    </div>
  );
};

export default HelloWorld;
