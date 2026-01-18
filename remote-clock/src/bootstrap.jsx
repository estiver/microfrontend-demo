import React from 'react';
import ReactDOM from 'react-dom/client';
import Clock from './Clock';

const App = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Remote Clock - Clock Component</h1>
      <Clock />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
