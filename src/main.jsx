import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Error from "./components/error.jsx"
import ProductDetails from './components/productDetails.jsx'
import ProductsPage from "./productsPage.jsx"
import Cart from './components/cart.jsx'
import { CartProvider } from './components/cartContext.jsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { ProductsProvider } from './components/productsContext.jsx'
const router = createBrowserRouter([
  {
    path:"/",
    element: <App/>,
    errorElement: <Error/>
  },
  {
    path:"/products",
    element:<ProductsPage/> 
  },
  {
    path: "/products/productDetails/id/:productIndex",
    element: <ProductDetails/>
  },
    {
    path: "/products/productDetails/title/:productTitle",
    element: <ProductDetails/>
  },
  {
    path: "/cart/",
    element: <Cart/>
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProductsProvider limit={5}>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </ProductsProvider>
    
  </StrictMode>,
)
