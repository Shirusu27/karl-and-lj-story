import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Self-hosted typefaces — no third-party font requests at runtime.
import '@fontsource/gloock/latin-400.css';
import '@fontsource-variable/manrope';
import '@fontsource/spectral/latin-400.css';
import '@fontsource/spectral/latin-400-italic.css';
import '@fontsource/spectral/latin-500.css';
import '@fontsource/spectral/latin-600.css';
import '@fontsource-variable/caveat';
import 'lenis/dist/lenis.css';

import './styles/global.css';
import './styles/hero.css';
import './styles/manifesto.css';
import './styles/film.css';
import './styles/reasons.css';
import './styles/letter.css';
import './styles/finale.css';

import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
