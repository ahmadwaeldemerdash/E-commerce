import { Link } from "react-router-dom"
function Error() {
    
    return(
        <div className="bg-black w-screen h-screen flex justify-start flex-col items-center">
            <div><h1 className="text-7xl font-Oswald font-bold p-8 text-white">404 Not Found</h1></div>
            <div><Link to="/" className="text-5xl text-white font-Oswald font-bold hover:underline hover:underline-offset-8">Home</Link></div>
        </div>    
    )
}

export default Error;
