import { useEffect, useState } from "react"

import Filters from "./filters.jsx"
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { isRouteErrorResponse } from "react-router-dom"
function Products(props) {
    const [selectedCategory, setSelectedCategory] = useState("")
    const [page, setPage] = useState(1)
    const [width, setWidth] = useState(window.innerWidth)
    const [prices, setPrices] = useState([])
    const [priceRange, setPriceRange] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [originalProducts, setOriginalProducts] = useState([])
    const [filterOpen, setFilterOpen] = useState(false)
    const [products, setProducts] = useState([])
   
    useEffect(()=>{
        if (products.length > 1){
            const MinMax = []
            for (let i = 0;i < products.length; i++){
                MinMax.push(products[i].price)
            }
            
            const Min = Math.min(...MinMax)
            
            const Max = Math.max(...MinMax)

            setPrices([Min, Max])
            setPriceRange([Min, Max])
        }
        
        
    }, [products])
        
    useEffect(()=> {
       setIsLoading(true)
       setTimeout(()=> setIsLoading(false), 3000)

    }
    ,[selectedCategory, priceRange])
    
    useEffect(()=>{
        if (originalProducts.length === 0){
            setOriginalProducts(products)
        }   
        
    }, [products])
     useEffect(()=>{
        Promise.all([
            fetch(`https://dummyjson.com/products/category/mens-shirts?limit=${props.limit}`).then(res => res.json()),
            fetch(`https://dummyjson.com/products/category/mens-shoes?limit=${props.limit}`).then(res => res.json()),
            fetch(`https://dummyjson.com/products/category/womens-dresses?limit=${props.limit}`).then(res => res.json()),
            fetch(`https://dummyjson.com/products/category/womens-shoes?limit=${props.limit}`).then(res => res.json())
        ]).then(([mensShirts, mensShoes, womensDresses, womensShoes]) => {
            
            setProducts([
                ...mensShirts.products,
                ...womensDresses.products,
                ...mensShoes.products,
                ...womensShoes.products,
            ])
           
        })
        

    },[])
   
        
        function updateWidth(){
            setWidth(window.innerWidth)
        }
        useEffect(() => {
            window.addEventListener("resize",updateWidth)
            return () => window.removeEventListener("resize", updateWidth)
        }, [])

        
     
    
            
            
        
    

    
     function sort(order){
    
        if (order !== "" && order==="asc"){
            
            setProducts(prevProducts => [...prevProducts].sort((a,b) => a.price - b.price))
        }
        else if (order !== "" && order==="dec"){
            setProducts(prevProducts => [...prevProducts].sort((a,b) => b.price - a.price))
        }
        else {
            
            setProducts(originalProducts)
        }
        
    }
    function renderFilter(){
        if (props.src === "products" && window.innerWidth > 640){
            
            return (
                <Filters selectedCategory = {selectedCategory} setSelectedCategory ={setSelectedCategory} prices={prices} setPriceRange={setPriceRange} priceRange = {priceRange}>
                </Filters>
            )
        }
        else if (props.src === "products" && window.innerWidth <= 640 && filterOpen === true ){
            return (
                <Filters selectedCategory = {selectedCategory} setSelectedCategory = {setSelectedCategory} prices = {prices} setPriceRange = {setPriceRange} priceRange = {priceRange} filterOpen={filterOpen} setFilterOpen={setFilterOpen}>
                </Filters>
            )
        
        }

        
    }
    const productsNum = products.length
    const numPages = products.length / 10
     function pagination(page){
        
        if (numPages < page){
            setPage(prevPage => Number(prevPage) + 1)
            
        }
        else if (page < numPages ){
            setPage(prevPage => Number(prevPage) - 1)
        }
        else {
            setPage(Number(page))
        }
        
    }
    
    let intial = 0
    let final = 10
    
    if (page  > 1){
        intial = intial + 10 * (page - 1)
        final = final + 10 *(page - 1)
    }

    
    let filtered = products.slice(intial, final)
    if (selectedCategory){
        filtered = products.filter(product => product.category === selectedCategory)
    }

    filtered = filtered.filter(product => product.price >= priceRange[0] && product.price <= priceRange[1])
    const productElements = filtered.map((product) => {
        
        // Rating algorithm
        const stars = []
        const decimal = product.rating - Math.floor(product.rating)
        const dec = Number(decimal.toFixed(1))
    
        let starNum = 0;
        let num = 0
        if (dec === 0.5){
            
            stars.push(<svg width="10" height="17" viewBox="0 0 10 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.76418 16.9793L9.19822 13.9561V0.255066L6.57901 5.89498L0.405762 6.64316L4.96026 10.877L3.76418 16.9793Z" fill="#FFC633"/>
                        </svg>
                        )
           starNum = Number(Math.floor(product.rating))
           num = starNum + 0.5
          
           
            
        }
        else {
            starNum = Math.round(product.rating)
          
        }
        
        for (let i = 0; i < starNum ;i++){
            
            stars.push(<span>
                <svg width="19" height="17" viewBox="0 0 19 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.24494 0L11.8641 5.63991L18.0374 6.38809L13.4829 10.6219L14.679 16.7243L9.24494 13.701L3.8109 16.7243L5.00697 10.6219L0.452479 6.38809L6.62573 5.63991L9.24494 0Z" fill="#FFC633"/></svg></span>)
        }
        //
         
        return (
            
            <>
                <div className="flex flex-col justify-center items-center">

                    <div className="md:w-[300px] min-w-0 min-h-0 md:h-[300px] w-[170px] h-[250px] flex justify-center items-center bg-[#efeeec] rounded-2xl">
                        <img src={product.images[0]} alt={product.title} className="w-[95%] h-[95%] object-cover" />

                    </div>  
                    

                    <div className="font-Poppins font-semibold  text-center md:text-start max-w-[250px]">{product.title}</div>
                    <div className="font-Poppins text-sm md:text-base text-center md:text-start flex gap-2">
                        <div className="flex">{stars.reverse()}</div>
                        <div>{num===0 ? starNum.toFixed(1) : num}/<span className="text-gray-400">5</span></div>
                    </div>
                
                    <div className="font-Satoshi font-semibold text-2xl md:text-3xl text-center md:text-start">${product.price}</div>
                </div>

            
        
            </>
            )
        })

    

  return (
    <>
        {props.src ==="products" && window.innerWidth > 640 || (window.innerWidth <=640 && filterOpen === false ) ? <div className= "absolute right-8">
            <div className="block md:hidden absolute top-0 left-0 transform -translate-x-36 -translate-y-2">
                <button onClick={e => setFilterOpen(prevState => !prevState)}>
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="32" height="32" rx="16" fill="#F0F0F0"/>
                    <path d="M16.75 15.75V21.5C16.75 21.6989 16.671 21.8897 16.5303 22.0303C16.3897 22.171 16.1989 22.25 16 22.25C15.8011 22.25 15.6103 22.171 15.4697 22.0303C15.329 21.8897 15.25 21.6989 15.25 21.5V15.75C15.25 15.5511 15.329 15.3603 15.4697 15.2197C15.6103 15.079 15.8011 15 16 15C16.1989 15 16.3897 15.079 16.5303 15.2197C16.671 15.3603 16.75 15.5511 16.75 15.75ZM20.5 20C20.3011 20 20.1103 20.079 19.9697 20.2197C19.829 20.3603 19.75 20.5511 19.75 20.75V21.5C19.75 21.6989 19.829 21.8897 19.9697 22.0303C20.1103 22.171 20.3011 22.25 20.5 22.25C20.6989 22.25 20.8897 22.171 21.0303 22.0303C21.171 21.8897 21.25 21.6989 21.25 21.5V20.75C21.25 20.5511 21.171 20.3603 21.0303 20.2197C20.8897 20.079 20.6989 20 20.5 20ZM22 17.5H21.25V10.5C21.25 10.3011 21.171 10.1103 21.0303 9.96967C20.8897 9.82902 20.6989 9.75 20.5 9.75C20.3011 9.75 20.1103 9.82902 19.9697 9.96967C19.829 10.1103 19.75 10.3011 19.75 10.5V17.5H19C18.8011 17.5 18.6103 17.579 18.4697 17.7197C18.329 17.8603 18.25 18.0511 18.25 18.25C18.25 18.4489 18.329 18.6397 18.4697 18.7803C18.6103 18.921 18.8011 19 19 19H22C22.1989 19 22.3897 18.921 22.5303 18.7803C22.671 18.6397 22.75 18.4489 22.75 18.25C22.75 18.0511 22.671 17.8603 22.5303 17.7197C22.3897 17.579 22.1989 17.5 22 17.5ZM11.5 18C11.3011 18 11.1103 18.079 10.9697 18.2197C10.829 18.3603 10.75 18.5511 10.75 18.75V21.5C10.75 21.6989 10.829 21.8897 10.9697 22.0303C11.1103 22.171 11.3011 22.25 11.5 22.25C11.6989 22.25 11.8897 22.171 12.0303 22.0303C12.171 21.8897 12.25 21.6989 12.25 21.5V18.75C12.25 18.5511 12.171 18.3603 12.0303 18.2197C11.8897 18.079 11.6989 18 11.5 18ZM13 15.5H12.25V10.5C12.25 10.3011 12.171 10.1103 12.0303 9.96967C11.8897 9.82902 11.6989 9.75 11.5 9.75C11.3011 9.75 11.1103 9.82902 10.9697 9.96967C10.829 10.1103 10.75 10.3011 10.75 10.5V15.5H10C9.80109 15.5 9.61032 15.579 9.46967 15.7197C9.32902 15.8603 9.25 16.0511 9.25 16.25C9.25 16.4489 9.32902 16.6397 9.46967 16.7803C9.61032 16.921 9.80109 17 10 17H13C13.1989 17 13.3897 16.921 13.5303 16.7803C13.671 16.6397 13.75 16.4489 13.75 16.25C13.75 16.0511 13.671 15.8603 13.5303 15.7197C13.3897 15.579 13.1989 15.5 13 15.5ZM17.5 12.5H16.75V10.5C16.75 10.3011 16.671 10.1103 16.5303 9.96967C16.3897 9.82902 16.1989 9.75 16 9.75C15.8011 9.75 15.6103 9.82902 15.4697 9.96967C15.329 10.1103 15.25 10.3011 15.25 10.5V12.5H14.5C14.3011 12.5 14.1103 12.579 13.9697 12.7197C13.829 12.8603 13.75 13.0511 13.75 13.25C13.75 13.4489 13.829 13.6397 13.9697 13.7803C14.1103 13.921 14.3011 14 14.5 14H17.5C17.6989 14 17.8897 13.921 18.0303 13.7803C18.171 13.6397 18.25 13.4489 18.25 13.25C18.25 13.0511 18.171 12.8603 18.0303 12.7197C17.8897 12.579 17.6989 12.5 17.5 12.5Z" fill="black"/>
                    </svg>
                    
                </button>
            </div>
           <span className="text-[#7a7a7a] font-Poppins" type="checkbox" defaultCheckedSort>Sort By Price: </span>
            
            <select onChange={e => sort(e.currentTarget.value)}>
                <option value="">Default</option>
                <option value="dec">High-low</option>
                <option value="asc" >Low-High</option>
            </select>
        </div> : null}

        <div className={`grid ${!filterOpen ? "grid-cols-2" : "grid-cols-1"} md:grid-cols-4 m-8 justify-center`}>
            
            <div>{renderFilter()}</div>

            <div className={`grid ${props.src === "products" ? "grid-cols-2 md:grid-cols-3 gap-8 col-span-3" : "grid-cols-1 md:grid-cols-4 col-span-4"} `}>
                
                {!isLoading ? (width > 640 || !filterOpen) && productElements : null}
                
                {isLoading === true ? Array(10).fill(0).map(() => {
                    return (
                        <div className="flex flex-col ml-12 items-center">
                        <div><Skeleton width={300} height={300}/></div>
                        <div><Skeleton height={20} width={200}/></div>
                        <div><Skeleton height={10} width={100}/></div>
                        <div><Skeleton height={30} width={75}/></div>
                        </div>
                        
                        
                    )
                    
                }) : null}
                
            </div>
            
        </div>
        
        {props.src === "products" ? <div className="flex justify-between md:m-8 items-center pr-2 pl-2">
            
            <button className='bg-white flex items-center px-3.5 gap-2 justify-evenly  md:w-[125px]  py-2 rounded-lg font-Poppins text-center transition-all duration-300 hover:bg-[#ffffff64] cursor-pointer transform hover:scale-105 hover:shadow-xl border-[1px] border-[#EFEFEF]'>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.8332 9.99996H4.1665M4.1665 9.99996L9.99984 15.8333M4.1665 9.99996L9.99984 4.16663" stroke="black" stroke-width="1.67" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>

                <span className="font-Poppins" onClick={() => pagination(numPages - 1)}>Previous</span>
            </button>
            
            <div className="flex items-center gap-4">
                <button onClick={e => pagination(e.currentTarget.value)} value="1" className="rounded-xl cursor-pointer  border-2 bg-[#F0F0F0] border-transparent px-5 flex justify-center items-center p-4 transform hover:scale-110 transition-all duration-300">
                    <span className="text-black font-semibold font-Satoshi">1</span>
                </button>
                   
                <button value="2" onClick={e => pagination(e.currentTarget.value)} className="rounded-xl cursor-pointer  border-2 bg-[#F0F0F0] border-transparent px-5 flex justify-center items-center p-4 transform hover:scale-110 transition-all duration-300">
                    <span className="text-black font-semibold font-Satoshi">2</span>
                </button>
            </div>


            <button className='bg-white flex items-center px-3.5 gap-2 justify-evenly  md:w-[125px]  py-2 rounded-lg font-Poppins text-center transition-all duration-300 hover:bg-[#ffffff64] cursor-pointer transform hover:scale-105 hover:shadow-xl border-[1px] border-[#EFEFEF]'>

                <span className="font-Poppins" onClick={() => pagination(numPages + 1)}>Next</span>
                <svg width="20" height="20" className="transform rotate-180" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.8332 9.99996H4.1665M4.1665 9.99996L9.99984 15.8333M4.1665 9.99996L9.99984 4.16663" stroke="black" stroke-width="1.67" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>

            </button>

            
        </div> : null}
    </>
  )
}

export default Products;
