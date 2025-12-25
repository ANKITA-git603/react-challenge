import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import './auth/AuthContext.jsx'   


createRoot(document.getElementById('root')).render(
  // <StrictMode>
       
  //     <App />
  //   </StrictMode>,
    <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
