import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import InfiniteChart from './Chart.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div>
      <h1>Infinite History Chart</h1>

      <InfiniteChart />
    </div>
  </StrictMode>,
)
