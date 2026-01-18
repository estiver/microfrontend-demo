import React, { Suspense, lazy } from 'react';

const HelloWorld = lazy(() => import('remoteHello/HelloWorld'));
const Clock = lazy(() => import('remoteClock/Clock'));

const App = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <header style={{
        backgroundColor: '#333',
        color: 'white',
        padding: '20px',
        borderRadius: '8px',
        textAlign: 'center',
        marginBottom: '20px'
      }}>
        <h1>Host App - Module Federation Demo</h1>
        <p>Aplicação host consumindo componentes de múltiplos microfrontends</p>
      </header>

      <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#fff3cd', borderRadius: '8px' }}>
        <p style={{ margin: 0, color: '#856404' }}>
          <strong>Componentes carregados de:</strong><br/>
          • HelloWorld → Remote Hello (porta 3001)<br/>
          • Clock → Remote Clock (porta 3002)
        </p>
      </div>

      <Suspense fallback={<div style={{ textAlign: 'center', padding: '20px' }}>Carregando componentes...</div>}>
        <HelloWorld />
        <Clock />
      </Suspense>

      <footer style={{
        marginTop: '30px',
        padding: '20px',
        backgroundColor: '#f0f0f0',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <p>Cada componente acima vem de uma aplicação remota independente usando Module Federation</p>
      </footer>
    </div>
  );
};

export default App;
