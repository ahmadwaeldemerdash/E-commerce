import { createContext } from "react";
import { useState, useEffect } from "react";

export const ProductsContext = createContext(null)

export function ProductsProvider({ children, limit = 5 }){
    const [products, setProducts] = useState([]);
    useEffect(()=>{
            Promise.all([
                fetch(`https://dummyjson.com/products/category/mens-shirts?limit=${limit}`).then(res => res.json()),
                fetch(`https://dummyjson.com/products/category/mens-shoes?limit=${limit}`).then(res => res.json()),
                fetch(`https://dummyjson.com/products/category/womens-dresses?limit=${limit}`).then(res => res.json()),
                fetch(`https://dummyjson.com/products/category/womens-shoes?limit=${limit}`).then(res => res.json())
            ]).then(([mensShirts, mensShoes, womensDresses, womensShoes]) => {
                
                setProducts([
                    ...mensShirts.products,
                    ...womensDresses.products,
                    ...mensShoes.products,
                    ...womensShoes.products,
                ])
               
            })
            
            
        },[limit])
        
        return (
            <ProductsContext.Provider value={products}>
                {children}
                
            </ProductsContext.Provider>
        )
       
} 
     

        
    
