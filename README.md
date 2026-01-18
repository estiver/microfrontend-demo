# Microfrontend Demo - Module Federation

Este projeto demonstra o uso de **Module Federation** (Webpack 5) para criar uma arquitetura de microfrontends com React, onde **cada componente é um microfrontend independente**.

## 📋 Estrutura do Projeto

```
microfrontend-demo/
├── host/                # Aplicação principal (porta 3000)
│   ├── src/
│   │   ├── App.jsx
│   │   └── index.jsx
│   ├── public/
│   │   └── index.html
│   ├── webpack.config.js
│   └── package.json
│
├── remote-hello/        # Microfrontend HelloWorld (porta 3001)
│   ├── src/
│   │   ├── HelloWorld.jsx
│   │   └── index.jsx
│   ├── public/
│   │   └── index.html
│   ├── webpack.config.js
│   └── package.json
│
└── remote-clock/        # Microfrontend Clock (porta 3002)
    ├── src/
    │   ├── Clock.jsx
    │   └── index.jsx
    ├── public/
    │   └── index.html
    ├── webpack.config.js
    └── package.json
```

## 🚀 Microfrontends

### 1. Remote Hello (porta 3001)
Microfrontend independente que expõe o componente **HelloWorld** - exibe "Hello World" com estilização verde.

### 2. Remote Clock (porta 3002)
Microfrontend independente que expõe o componente **Clock** - mostra a hora atual do sistema, atualizando a cada segundo com estilização azul.

### 3. Host (porta 3000)
Aplicação principal que consome e orquestra os microfrontends acima.

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca para construção de interfaces
- **Webpack 5** - Bundler com suporte a Module Federation
- **Module Federation** - Permite compartilhar código entre aplicações em runtime
- **Babel** - Transpilador JavaScript

## 📦 Instalação

Instale as dependências de cada aplicação independentemente:

### Passo 1: Instalar dependências do Remote Hello

```bash
cd remote-hello
npm install
```

### Passo 2: Instalar dependências do Remote Clock

```bash
cd ../remote-clock
npm install
```

### Passo 3: Instalar dependências do Host

```bash
cd ../host
npm install
```

## ▶️ Como Rodar

### ⚠️ Importante: Execute nesta ordem!

Você precisa de **3 terminais** para rodar todas as aplicações:

### 1. Inicie o Remote Hello (PRIMEIRO)

Em um terminal, execute:

```bash
cd remote-hello
npm start
```

✅ Remote Hello estará disponível em: http://localhost:3001

### 2. Inicie o Remote Clock (SEGUNDO)

Em outro terminal, execute:

```bash
cd remote-clock
npm start
```

✅ Remote Clock estará disponível em: http://localhost:3002

### 3. Inicie o Host (POR ÚLTIMO)

Em um terceiro terminal, execute:

```bash
cd host
npm start
```

✅ Host App estará disponível em: http://localhost:3000

## 🎯 Como Funciona

1. **Remote Hello** (porta 3001) é um microfrontend independente que expõe o componente `HelloWorld`

2. **Remote Clock** (porta 3002) é um microfrontend independente que expõe o componente `Clock`

3. **Host App** (porta 3000) consome esses componentes dinamicamente em runtime de aplicações diferentes

4. Os componentes são carregados de forma assíncrona usando `React.lazy()` e `Suspense`

5. As dependências compartilhadas (React e ReactDOM) são carregadas apenas uma vez, evitando duplicação

6. Cada microfrontend pode ser desenvolvido, testado e deployado **independentemente**

## 🔍 Testando

1. Acesse http://localhost:3000 no navegador (Host App)
2. Você verá os dois componentes (HelloWorld do remote-hello e Clock do remote-clock) funcionando juntos
3. O relógio deve atualizar automaticamente a cada segundo
4. Você também pode acessar cada microfrontend de forma independente:
   - http://localhost:3001 - Remote Hello rodando standalone
   - http://localhost:3002 - Remote Clock rodando standalone

## 📝 Conceitos-Chave

### Module Federation

Module Federation é um recurso do Webpack 5 que permite:
- Carregar código de outras aplicações em runtime
- Compartilhar dependências entre aplicações
- Criar arquiteturas de microfrontends escaláveis

### Configuração no Remote Hello (`remote-hello/webpack.config.js`)

```javascript
new ModuleFederationPlugin({
  name: 'remoteHello',
  filename: 'remoteEntry.js',
  exposes: {
    './HelloWorld': './src/HelloWorld.jsx',
  },
  shared: ['react', 'react-dom']
})
```

### Configuração no Remote Clock (`remote-clock/webpack.config.js`)

```javascript
new ModuleFederationPlugin({
  name: 'remoteClock',
  filename: 'remoteEntry.js',
  exposes: {
    './Clock': './src/Clock.jsx',
  },
  shared: ['react', 'react-dom']
})
```

### Configuração no Host (`host/webpack.config.js`)

```javascript
new ModuleFederationPlugin({
  name: 'host',
  remotes: {
    remoteHello: 'remoteHello@http://localhost:3001/remoteEntry.js',
    remoteClock: 'remoteClock@http://localhost:3002/remoteEntry.js',
  },
  shared: ['react', 'react-dom']
})
```

### Consumindo no Host (`host/src/App.jsx`)

```javascript
import { lazy } from 'react';

const HelloWorld = lazy(() => import('remoteHello/HelloWorld'));
const Clock = lazy(() => import('remoteClock/Clock'));
```

## 🔧 Build para Produção

Cada microfrontend pode ser buildado independentemente:

### Remote Hello
```bash
cd remote-hello
npm run build
```

### Remote Clock
```bash
cd remote-clock
npm run build
```

### Host
```bash
cd host
npm run build
```

Os arquivos buildados estarão na pasta `dist/` de cada aplicação.

## 💡 Vantagens desta Arquitetura

✅ **Desenvolvimento Independente**: Cada time pode trabalhar em seu próprio microfrontend
✅ **Deploy Independente**: Atualizar um componente sem redeployar toda a aplicação
✅ **Tecnologias Diferentes**: Cada microfrontend pode usar versões diferentes de bibliotecas
✅ **Escalabilidade**: Adicionar novos microfrontends sem afetar os existentes
✅ **Isolamento**: Bugs em um microfrontend não afetam os outros

## 📚 Próximos Passos

- Adicionar mais microfrontends independentes
- Implementar roteamento entre microfrontends
- Adicionar gerenciamento de estado compartilhado
- Configurar CI/CD para deploy independente de cada microfrontend
- Implementar estratégias de versionamento
- Adicionar tratamento de erros global

## 🤝 Contribuindo

Sinta-se à vontade para experimentar e adicionar novos componentes!

## 📄 Licença

MIT
