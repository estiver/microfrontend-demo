import React from 'react';
import ReactDOM from 'react-dom/client';
import HelloWorld from './HelloWorld';

const App = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Remote Hello - HelloWorld Component</h1>
      <HelloWorld />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
