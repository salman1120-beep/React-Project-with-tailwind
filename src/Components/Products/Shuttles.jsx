import { useSelector } from "react-redux"
import { NavLink, Outlet } from "react-router-dom"

const Shuttles  = () =>{
    const shuttles = useSelector((state)=>(state.productData.shuttles))
    return(
        <>
            <div className="title text-4xl font-bold text-gray-700 pl-5 pt-5">
                <h1>SHUTTLES</h1>
                <h1 className="md:block hidden text-gray-700 text-center">____________________________________________________________________________</h1>
            </div>
            <div className="Shuttles  grid gap-1 pl-5 pr-5 mt-3 lg:grid-cols-4 md:grid-cols-2">
                {
                    shuttles?.map((shuttle)=>(
                        <div className="flex justify-center items-center">
                            <div class="card group mt-4 ml-4 flex w-60 flex-col items-center overflow-hidden rounded-2xl border-2 border-olive-950 space-y-2 hover:scale-110 z-10 transition-all duration-150">
                                <div className="title"></div>
                                <div class="image h-40 w-full overflow-hidden">
                                    <img src={shuttle.image} alt="Image" />
                                </div>
                                <div class="name text-xl font-bold text-center]">{shuttle.name}</div>
                                <div class="Description text-center px-1">{shuttle.description}</div>
                                <div class="BuyButton">
                                    <button class="w-20 rounded-lg bg-gray-700 text-amber-50 mb-2 cursor-pointer hover:text-gray-400 active:text-amber-50 transition-all duration-150 flex justify-center items-center h-8"><NavLink to={`Model/${shuttle.id}`}>Buy</NavLink></button>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
            <Outlet/>
        </>
    )
}

export default Shuttles