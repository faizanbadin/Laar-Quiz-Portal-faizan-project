import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import {GlobalStyles} from '../../styles/GlobalStyles'
import './styles/GlobalStyles.css';
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
