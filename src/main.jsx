import React from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import './i18n';
import App from './App.jsx';
import './styles/reset.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/core-components.css';
import './styles/components.css';
import './styles/checkout.css';
import './styles/branch-map.css';
import './styles/product-experience.css';
import './styles/legal.css';
import './styles/utilities.css';
import './styles/menu-experience.css';
import './styles/brand-refresh.css';
import './styles/theme-system.css';
import './styles/mobile-first.css';
import './styles/refined-surfaces.css';
import './styles/footer-refinement.css';
import './styles/navbar-glass.css';

createRoot(document.getElementById('root')).render(
 <React.StrictMode>
  <BrowserRouter>
   <App/>
  </BrowserRouter>
 </React.StrictMode>
);
