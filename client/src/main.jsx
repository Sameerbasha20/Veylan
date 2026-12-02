import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles/global.css';
import './styles/home.css';
import './styles/extras.css';
import './styles/media.css';
import './styles/footer.css';
import './styles/pages.css';
import './styles/pages2.css';

// The app manages scroll position itself (see ScrollReset in App.jsx).
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
