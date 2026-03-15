import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { Toaster } from 'react-hot-toast'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          borderRadius: '12px',
          background: '#2f2f33',
          color: '#fff',
          fontSize: '14px',
          fontWeight: '500',
        },
        success: {
          iconTheme: { primary: '#2a9d8f', secondary: '#fff' },
        },
        error: {
          iconTheme: { primary: '#e63946', secondary: '#fff' },
        },
      }}
    />
  </React.StrictMode>
)
