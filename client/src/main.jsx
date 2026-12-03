import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles/global.css';
import './styles/palettes.css';
import './styles/home.css';
import './styles/extras.css';
import './styles/media.css';
import './styles/footer.css';
import './styles/pages.css';
import './styles/pages2.css';
import './styles/plain.css';
import './styles/palette-switcher.css';
import PaletteSwitcher, { applyStoredPalette } from './components/PaletteSwitcher.jsx';

// The app manages scroll position itself (see ScrollReset in App.jsx).
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

const palette = applyStoredPalette();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      <PaletteSwitcher initial={palette} />
    </BrowserRouter>
  </StrictMode>,
);

// Stop the photo shimmer once each image has loaded.
document.addEventListener('load', (e) => { if (e.target.tagName === 'IMG') e.target.classList.add('is-loaded'); }, true);
