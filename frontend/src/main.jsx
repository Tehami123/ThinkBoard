import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {Toaster} from "react-hot-toast"
import { BrowserRouter } from "react-router";


createRoot(document.getElementById('root')).render(

  
  
    <BrowserRouter>
     <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_50%,#06f006_100%)]"></div>
    <App />
    <Toaster/>
    </BrowserRouter>
 
)
