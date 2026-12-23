import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './ui/styles/tokens.css';
import './ui/styles/materials.css';
import './ui/styles/landing.css';
import './ui/styles/vn-stage.css';
import './ui/styles/overlays.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
