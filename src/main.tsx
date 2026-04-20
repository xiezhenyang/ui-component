import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './themes/index.less';
import '@/styles/common.less';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
