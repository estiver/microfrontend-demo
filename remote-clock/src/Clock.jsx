import React, { useState, useEffect } from 'react';

const Clock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{
      padding: '20px',
      backgroundColor: '#2196F3',
      color: 'white',
      borderRadius: '8px',
      textAlign: 'center',
      margin: '10px 0'
    }}>
      <h2>Relógio do Sistema</h2>
      <div style={{ fontSize: '2rem', fontFamily: 'monospace' }}>
        {time.toLocaleTimeString('pt-BR')}
      </div>
      <p style={{ fontSize: '0.9rem', marginTop: '10px' }}>
        {time.toLocaleDateString('pt-BR', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })}
      </p>
      <p style={{ fontSize: '0.8rem', marginTop: '5px', opacity: 0.8 }}>
        Este componente vem do Remote Clock (porta 3002)
      </p>
    </div>
  );
};

export default Clock;
