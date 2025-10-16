
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { OpinionsProvider } from './contexts';
import { AuthProvider } from './contexts';
import { HashRouter } from 'react-router-dom';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <HashRouter>
      <AuthProvider>
        <OpinionsProvider>
          <App />
        </OpinionsProvider>
      </AuthProvider>
    </HashRouter>
  </React.StrictMode>
);
