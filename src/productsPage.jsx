import { useState } from 'react'
import Header from "./components/Header.jsx"
import Footer from './components/footer.jsx'
import Filters from "./components/filters.jsx"
import Products from "./components/products.jsx"


function ProductsPage() {

  return (
    <>
        <Header/>
        <Products limit="0" src="products"/>
        <Footer/>

    </>
  )
}

export default ProductsPage
