import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter } from 'react-router'
import App from './App.jsx'
import { store } from './redux/store.js'
import { Provider } from "react-redux";
import axios from 'axios';

axios.defaults.baseURL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <BrowserRouter>
      <App />

    </BrowserRouter>



  </Provider>



)
