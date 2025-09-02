import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Error from "./components/error.jsx"
import ProductsPage from "./productsPage.jsx"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
const router = createBrowserRouter([
  {
    path:"/",
    element: <App/>,
    errorElement: <Error/>
  },
  {
    path:"/products",
    element:<ProductsPage/>
    
    
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
