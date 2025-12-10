import { createRoot } from 'react-dom/client'
import { App } from './App.jsx'
import './services/i18.js'
import './assets/style/main.css'

createRoot(document.getElementById('root')).render(
    // <StrictMode>
    <App />
    // </StrictMode>,
)
