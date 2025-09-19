import { useState,createContext, useEffect } from "react"

export const CartContext = createContext(null)
export function CartProvider({ children }){
    const [cartItems, setCartItems] = useState(() =>{
        const storedCart = localStorage.getItem("cart")
        return storedCart ? JSON.parse(storedCart) : []
    } )
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cartItems))
    }, [cartItems])
    
    function addItem(productId){
        
        setCartItems(prevCart => {
        if (prevCart.length === 0){
            return [{id: productId, quantity: 1}] 
        }
        else if (!prevCart.find(item => item.id === productId)){
           
            return [...prevCart, {id: productId, quantity: 1}] 
        }
        else {
            return prevCart
        }
        })
    }   
    function increaseQuantity(productId, productStock){
           setCartItems(prevCart => {
            return prevCart.map(item => 
                item.id === productId && item.quantity < productStock ? 
                {...item, quantity: item.quantity + 1}
                : item
                )
            }
        )     
    }
    function removeItem(productId){
        setCartItems(prevCart => prevCart.filter(item => item.id !== productId))
    }

    function decreaseQuantity(productId){
        setCartItems(prevCart => 
            prevCart.map(item => (
                item.id === productId && item.quantity > 1 ? {...item, quantity: item.quantity - 1} 
                : item

            ))
        )
    }

    return (
        <CartContext.Provider value={{addItem, cartItems, removeItem, increaseQuantity, decreaseQuantity}}>
            {children}
        </CartContext.Provider>
    )


}
