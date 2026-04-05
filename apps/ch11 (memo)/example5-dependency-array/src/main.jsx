/**
 * No StrictMode to avoid double renders, so can see
 * effects of memoization more clearly.
 */
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from './contexts/ThemeProvider'
import App from './App'
import './index.css'


createRoot(document.getElementById('root')).render(
    <ThemeProvider>
        <App />
    </ThemeProvider>
)
