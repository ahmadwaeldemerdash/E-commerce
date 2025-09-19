import Header from "./components/Header.jsx"
import Footer from './components/footer.jsx'
import Products from "./components/products.jsx"
import DemoBreadcrumb from './components/breadcrumb.jsx'


function ProductsPage() {

  return (
    <>
        <Header/>
        <DemoBreadcrumb />
        <Products src="products"/>
        <Footer/>

    </>
  )
}

export default ProductsPage
