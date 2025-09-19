import { useParams } from "react-router-dom"
import { useContext, useState, useEffect } from "react"
import { ProductsContext } from "./productsContext"
import Header from "./Header"
import Footer from "./footer"
import Rating from "./rating.jsx"
import Reviews from "./reviews.jsx"
import { CartContext } from "./cartContext.jsx";
import DemoBreadcrumb from "./breadcrumb.jsx"
import Skeleton from "react-loading-skeleton"


function ProductDetails() {
    const [isLoading, setIsLoading] = useState(false)
    const { addItem } = useContext(CartContext)
    const products = useContext(ProductsContext)
    let product
    const { productIndex, productTitle } = useParams()
    if (productIndex !== undefined){
        product = products[productIndex]
    }
    else if (productTitle !== undefined){
        const decoded = decodeURIComponent(productTitle)
        product = products.find((product) => product.title === decoded)
    }
   
    const [mainImage, setMainImage] = useState("")
    let Revs
    if (product){
        Revs = []
        for (let i = 0; i < product.reviews.length; i++){
            Revs.push(product.reviews[i].rating)
        }
    }

    useEffect(()=>{
        setIsLoading(true)
        setTimeout(() => {
            setIsLoading(false)
        }, 5000);
    }, [])

    
    function changeImage(url){
      setMainImage(url)
    }
    useEffect(()=>{
        if (product){
            setMainImage(product.images[0])

        }      
    },[])
     

    function productDetails(){
        if (product){
            return (
              <>
                {!isLoading ? <div className="flex flex-col md:grid md:grid-cols-2 mt-12 p-8">
                    <div className="flex gap-2 flex-col-reverse md:flex-row justify-center items-center">

                        <div className="flex gap-4">
                            <button className="flex-row md:flex-col flex gap-2 w-full ">{product.images.map((image, index) => index < 3 ? <img onClick={e => changeImage(product.images[index])} tabIndex={0} className="focus:border-2 border-black min-h-[125px] min-w-[100px]  max-h-[170px] bg-[#efeeec] rounded-xl mb-4 object-cover h-[106px] " src={product.images[index]} alt="product image" /> : null)}</button>
                        </div>

                         <div>
                            <img className="min-h-[250px] min-w-0 md:h-[485px] bg-[#efeeec] border-transparent rounded-3xl flex object-cover " src={mainImage !== "" ?  mainImage : product.images[0]} alt="Main product image" />
                        </div> 
                    </div>

                    <div className="flex flex-col gap-4 mt-8 m-8">
                        <h1 className="text-xl font-bold font-Oswald md:text-3xl">{product.title}</h1>
                        <Rating rating={product.rating} src="products"/>
                        <span className="text-2xl md:text-3xl font-bold font-Satoshi">${product.price}</span>
                        <p className="text-stone-500 font-Poppins text-sm md:text-base flex justify-center items-center">
                            {product.description}
                        </p>
                        <a href="/cart">
                        <button onClick={e => addItem(product.id)} className='bg-black max-w-[400px] text-white font-Poppins rounded-3xl text-center transition-all duration-300 hover:bg-[rgba(0,0,5,0.80)] cursor-pointer transform  hover:shadow-xl py-3 px-3 w-full'>
                            Add to Cart
                        </button>
                        </a>
                        
                    </div>
                </div> : 
                
                <div className="flex flex-col md:grid md:grid-cols-2 mt-12 p-8">
                
                <div className="flex flex-col-reverse md:flex-row justify-center items-center gap-2">
                    
                    <div className="flex gap-4 flex-row md:flex-col">
                    {[...Array(3)].map((_, i) => (
                        <Skeleton key={i} width={100} height={125} className="rounded-xl" />
                    ))}
                    </div>
                    <Skeleton
                    className="rounded-3xl"
                    width={350}
                    height={485}
                    />
                </div>
                 
                <div className="flex flex-col gap-4 mt-8 m-8">
                    <Skeleton width="60%" height={30} /> 
                    <Skeleton width="40%" height={20} /> 
                    <Skeleton width="30%" height={28} /> 
                    <Skeleton count={3} />
                    <Skeleton width="100%" height={48} className="rounded-3xl" /> 
                </div>
                </div>
                
                
                }
                <div>
                   <Reviews src={"productDetails"} Reviews={product.reviews} rating={1}/>
                </div> 
            </> 
        )
        }
        return(
            null
        )
    }
    
        return(
            <>
            <Header />
            <DemoBreadcrumb />
            {productDetails()}
            <Footer />
            </>

        )
}

export default ProductDetails;
