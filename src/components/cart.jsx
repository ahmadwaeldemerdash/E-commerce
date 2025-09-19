import { useContext } from "react"
import Header from "./Header"
import Footer from "./footer"
import { ProductsContext } from "./productsContext"
import { CartContext } from "./cartContext"
import DemoBreadcrumb from "./breadcrumb"

function Cart(){
    const products = useContext(ProductsContext)
    const {cartItems, removeItem, increaseQuantity, decreaseQuantity} = useContext(CartContext)

    let subtotal = 0
    let quantity
        const cartProducts = products.filter((product) => 
        cartItems.some(item => item.id === product.id)
    )
        
        const cartElements = cartProducts.map((product) => {
        
        cartItems.map(Item => {
            if (Item.id === product.id){
                subtotal = Math.round(subtotal + Item.quantity * product.price)
                quantity = Item.quantity
            }
        })
    
        return (
            <>
                <div className="flex justify-between p-4 border-b-2 border-[#EFEFEF] min-w-0">
                        <div className="flex relative gap-2 w-full">
                            <div className="w-[150px] h-[150px] flex justify-center products-center bg-[#efeeec] rounded-2xl">
                                <img src={product.images[0]} alt={product.title} className="w-full h-[95%] object-cover min-w-[75px]" />
                            </div>  
                            <div className="flex flex-col gap-8 w-full">
                                <div className="font-Oswald font-bold text-2xl flex justify-between items-start gap-2">
                                    <div>{product.title}</div>
                                    <div>
                                        <button className="cursor-pointer" onClick={e => removeItem(product.id)}>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M20.25 4.5H16.5V3.75C16.5 3.15326 16.2629 2.58097 15.841 2.15901C15.419 1.73705 14.8467 1.5 14.25 1.5H9.75C9.15326 1.5 8.58097 1.73705 8.15901 2.15901C7.73705 2.58097 7.5 3.15326 7.5 3.75V4.5H3.75C3.55109 4.5 3.36032 4.57902 3.21967 4.71967C3.07902 4.86032 3 5.05109 3 5.25C3 5.44891 3.07902 5.63968 3.21967 5.78033C3.36032 5.92098 3.55109 6 3.75 6H4.5V19.5C4.5 19.8978 4.65804 20.2794 4.93934 20.5607C5.22064 20.842 5.60218 21 6 21H18C18.3978 21 18.7794 20.842 19.0607 20.5607C19.342 20.2794 19.5 19.8978 19.5 19.5V6H20.25C20.4489 6 20.6397 5.92098 20.7803 5.78033C20.921 5.63968 21 5.44891 21 5.25C21 5.05109 20.921 4.86032 20.7803 4.71967C20.6397 4.57902 20.4489 4.5 20.25 4.5ZM10.5 15.75C10.5 15.9489 10.421 16.1397 10.2803 16.2803C10.1397 16.421 9.94891 16.5 9.75 16.5C9.55109 16.5 9.36032 16.421 9.21967 16.2803C9.07902 16.1397 9 15.9489 9 15.75V9.75C9 9.55109 9.07902 9.36032 9.21967 9.21967C9.36032 9.07902 9.55109 9 9.75 9C9.94891 9 10.1397 9.07902 10.2803 9.21967C10.421 9.36032 10.5 9.55109 10.5 9.75V15.75ZM15 15.75C15 15.9489 14.921 16.1397 14.7803 16.2803C14.6397 16.421 14.4489 16.5 14.25 16.5C14.0511 16.5 13.8603 16.421 13.7197 16.2803C13.579 16.1397 13.5 15.9489 13.5 15.75V9.75C13.5 9.55109 13.579 9.36032 13.7197 9.21967C13.8603 9.07902 14.0511 9 14.25 9C14.4489 9 14.6397 9.07902 14.7803 9.21967C14.921 9.36032 15 9.55109 15 9.75V15.75ZM15 4.5H9V3.75C9 3.55109 9.07902 3.36032 9.21967 3.21967C9.36032 3.07902 9.55109 3 9.75 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V4.5Z" fill="#FF3333"/>
                                        </svg>
                                        </button>
                                    </div>


                                </div>
                                <div className="text-3xl font-Satoshi font-bold flex justify-between gap-2 items-center min-w-[200px] w-full">
                                    <span>${product.price}</span>
                                    <button className="flex justify-between bg-[#f0f0f0] border-transparent rounded-3xl self-end min-w-[125px] transition-all duration-300 cursor-pointer hover:shadow-xl py-2 px-2">
                                    <button className="cursor-pointer" onClick={e => decreaseQuantity(product.id)}>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M21.375 12C21.375 12.2984 21.2565 12.5845 21.0455 12.7955C20.8345 13.0065 20.5484 13.125 20.25 13.125H3.75C3.45163 13.125 3.16548 13.0065 2.9545 12.7955C2.74353 12.5845 2.625 12.2984 2.625 12C2.625 11.7016 2.74353 11.4155 2.9545 11.2045C3.16548 10.9935 3.45163 10.875 3.75 10.875H20.25C20.5484 10.875 20.8345 10.9935 21.0455 11.2045C21.2565 11.4155 21.375 11.7016 21.375 12Z" fill="black"/>
                                        </svg>
                                    </button>
                                    
                                    <div className="font-bold font-Satoshi text-lg md:text-xl">{quantity !== undefined ? quantity : 0}</div>
                                    
                                    <button className="cursor-pointer" onClick={e => increaseQuantity(product.id, product.stock)}>
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M19.375 10C19.375 10.2984 19.2565 10.5845 19.0455 10.7955C18.8345 11.0065 18.5484 11.125 18.25 11.125H11.125V18.25C11.125 18.5484 11.0065 18.8345 10.7955 19.0455C10.5845 19.2565 10.2984 19.375 10 19.375C9.70163 19.375 9.41548 19.2565 9.2045 19.0455C8.99353 18.8345 8.875 18.5484 8.875 18.25V11.125H1.75C1.45163 11.125 1.16548 11.0065 0.954505 10.7955C0.743526 10.5845 0.625 10.2984 0.625 10C0.625 9.70163 0.743526 9.41548 0.954505 9.2045C1.16548 8.99353 1.45163 8.875 1.75 8.875H8.875V1.75C8.875 1.45163 8.99353 1.16548 9.2045 0.954505C9.41548 0.743526 9.70163 0.625 10 0.625C10.2984 0.625 10.5845 0.743526 10.7955 0.954505C11.0065 1.16548 11.125 1.45163 11.125 1.75V8.875H18.25C18.5484 8.875 18.8345 8.99353 19.0455 9.2045C19.2565 9.41548 19.375 9.70163 19.375 10Z" fill="black"/>
                                        </svg>
                                    </button>
                                </button>
                                </div>
                            </div>
                        </div>


                       


                    
                    
                </div>    
            </>
          )
        }
    )
    
    
    
    function showCart(){
        return(
            <section className="md:ml-24 flex flex-col gap-8 transform md:transform md:-translate-y-12 p-4">
                
                {cartItems.length > 0 ? <h1 className="text-7xl font-Oswald font-extrabold self-center">Your Cart</h1> : <h1 className="text-6xl font-Oswald font-bold m-8">Your Cart is Empty!</h1> }
                {cartItems.length > 0 ? 
                <div className="flex lg:flex-row flex-col gap-4 w-full justify-center">
                    <div className="border-2 max-w-[715px] h-auto border-[#ECECEC] rounded-3xl min-w-[0]">
                        {cartElements} 
                    </div>
                    <div className="border-2 max-h-[500px] min-w-[300px] m-4 md:w-[450px] max-w-[500px] border-[#ECECEC] rounded-3xl p-4 gap-4 flex flex-col ">
                        <h1 className="text-2xl font-Satoshi font-bold">Order Summary</h1>

                        <div className="flex justify-between"><span className="text-xl font-Satoshi text-[#a0a0a0] font-normal">Subtotal</span><span className="font-Satoshi text-xl font-bold">${subtotal}</span></div>

                        <div className="flex justify-between"><span className="text-xl font-Satoshi text-[#a0a0a0] font-normal">Delivery Fee</span><span className="font-Satoshi text-xl font-bold">$15</span></div>
                        <div className="border-t-2 w-full border-[#ececec]"></div>

                        <div className="flex justify-between"><span className="text-xl font-Satoshi text-[#a0a0a0] font-normal">Total</span><span className="font-Satoshi text-2xl font-bold">${subtotal - 15}</span></div>
                        
                        <div className="flex gap-4">
                            <button className='bg-black  text-white font-Poppins rounded-3xl text-center transition-all duration-300 hover:bg-[rgba(0,0,5,0.80)] cursor-pointer transform  hover:shadow-xl py-3 px-3 w-full'>
                                Go To Checkout
                            </button>
                        </div>

                    </div>
                </div> : null}
            </section>
        )
    }
    return(
        <>
        <Header/>
        <DemoBreadcrumb/>
        {showCart()}
        <Footer/>
        </>
    )
}

export default Cart;




