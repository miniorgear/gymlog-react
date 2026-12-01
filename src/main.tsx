import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import { UnitProvider } from './context/UnitContext'
import './index.css'

/*
 * THE ENTRY POINT. index.html has <div id="root"></div>; React takes it over from here.
 *
 *   <StrictMode>     dev-only extra checks (e.g. mounts components twice to test cleanups)
 *   <BrowserRouter>  makes URLs like /workouts/3 work (React Router)
 *   <UnitProvider>   kg/lb preference, available everywhere through context
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <UnitProvider>
        <App />
      </UnitProvider>
    </BrowserRouter>
  </StrictMode>,
)
