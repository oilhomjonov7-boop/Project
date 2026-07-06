import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router-dom'
import { routes } from './routes'
import ThemeProvider from './contexts/ThemeContext'

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <RouterProvider router={routes}/>
  </ThemeProvider>
)
