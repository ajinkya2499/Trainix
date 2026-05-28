import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "./style/global.css"
import "./style/variables.css"
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { QueryClientProvider } from '@tanstack/react-query'
import { store } from './redux/store.js'
import { qureyClient } from './query/queryClient.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Provider store={store}>
      <QueryClientProvider client={qureyClient}>
    <App />
    </QueryClientProvider>
    </Provider>
    </BrowserRouter>
  </StrictMode>,
)
