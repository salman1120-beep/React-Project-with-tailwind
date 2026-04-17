import { useSelector } from "react-redux"
import { NavLink, useParams,useNavigate } from "react-router-dom"

const Model = () =>{
    const {product} = useParams()
    const productID = Number(product)
    const navigate = useNavigate()

    const allRackets = useSelector((state)=>state.productData.rackets)
    const allShuttles = useSelector((state)=>(state.productData.shuttles))
    const allKits = useSelector((state)=>(state.productData.kits))
    const allFootwear = useSelector((state)=>(state.productData.footwear))

    let selectedItem = null
    if(productID <=8){
        selectedItem = allRackets.find((racket) => racket.id === productID)
    }
    else if(productID > 8 && productID <=16){
        selectedItem = allShuttles.find((shuttle) => shuttle.id === productID)
    }
    else if(productID > 16 && productID <=24){
        selectedItem = allFootwear.find((shoe) => shoe.id === productID)
    }
    else{
        selectedItem = allKits.find((kit) => kit.id === productID)
    }
    const navigateToRespectiveProduct = (id)=>{
        if(id <=8){
            navigate('/Rackets')
        }
        else if(productID > 8 && productID <=16){
            navigate('/Shuttles')
        }
        else if(productID > 16 && productID <=24){
            navigate('/Footwear')
        }
        else{
            navigate('/Kits')
        }
    }
    return(
        <div className="model fixed z-90 inset-0 w-full h-full backdrop-blur-sm bg-amber-50/50 flex items-center justify-center">
 
         
                <div className="ModelContent overflow-hidden w-200 h-100 bg-white border border-black rounded-2xl grid grid-cols-2">
                    <div className="modelImage">
                        <img src={selectedItem.image} alt="image" />
                    </div>
                    <div className="Information px-2 flex flex-col items-center justify-center space-y-2">
                        <div className="name">
                            <h1 className="text-3xl font-bold">{selectedItem.name}</h1>
                        </div>
                        <div className="description">
                            <h1 className="text-xl">{selectedItem.description}</h1>
                        </div>
                        <div className="price">
                            <h1 className="text-2xl">Price: <span>{selectedItem.price}</span>$</h1>
                        </div>
                        <div className="buttons flex space-x-2">
                            <button className="w-20 h-8 rounded-lg bg-gray-700 text-amber-50 mb-2 cursor-pointer hover:text-gray-400 active:text-amber-50 transition-all duration-150"><NavLink to={'/Login'}>Buy Now</NavLink></button>
                            <button className="w-20 rounded-lg bg-red-500 text-amber-50 mb-2 cursor-pointer hover:text-gray-400 active:text-amber-50 transition-all duration-150" onClick={()=>{navigateToRespectiveProduct(selectedItem.id)}}>Cancel</button>
                        </div>
                    </div>
                </div>
     
        
        </div>
    )
}

export default Model