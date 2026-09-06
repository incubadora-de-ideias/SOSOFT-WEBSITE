import ReactDOM from "react-dom/client"
import './index.css'
import React from 'react'
import App from './App'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from "./context/themeProvider";
import { LanguageProvider } from "./context/languageProvider";


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <LanguageProvider>
    <BrowserRouter >
      <App />
    </BrowserRouter>
    </LanguageProvider>
  </ThemeProvider>
  </React.StrictMode>,
)
