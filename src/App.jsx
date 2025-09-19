import Header from "./components/Header.jsx"
import Footer from './components/footer.jsx'
import Main from './components/main.jsx'
import DemoBreadcrumb from "../src/components/breadcrumb.jsx"

function App() {

  return (
    <>
      <Header/>  
      <DemoBreadcrumb />
      <Main/>
      <Footer/>
    </>
  )
}

export default App
