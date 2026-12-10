import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Privacy from './Privacy.jsx';
import { Analytics } from '@vercel/analytics/react';

const Page = window.location.pathname.replace(/\/+$/, '') === '/privacy' ? Privacy : App;

createRoot(document.getElementById('root')).render(<><Page/><Analytics/></>);
