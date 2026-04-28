import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';

// IMPORTANTE: Bootstrap primero para que cargue los estilos base
import 'bootstrap/dist/css/bootstrap.min.css';
// Tu CSS personalizado después para que pueda sobrescribir a Bootstrap si es necesario
import './index.css'; 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);