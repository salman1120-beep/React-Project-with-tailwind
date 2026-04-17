import './App.css'
import About from './Components/About'
import Home from './Components/Home'
import Login from './Components/Login'
import Model from './Components/Model'
import Footwear from './Components/Products/Footwear'
import Kits from './Components/Products/Kits'
import Rackets from './Components/Products/Rackets'
import Shuttles from './Components/Products/Shuttles'
import SignUp from './Components/Signup'
import Navbar from './Navbar'
import Footer from './Components/Footer'
import { BrowserRouter,Route,Routes } from 'react-router-dom'

function App() {
    return (
        <BrowserRouter>
        <>
            <div className='flex flex-col'>
                <Navbar/>
                <Routes>
                    <Route path='/' Component={Home}/>
                    <Route path='/About' Component={About}/>
                    <Route path='/Login' Component={Login}/>
                    <Route path='/Signup' Component={SignUp}/>
                    <Route path='/Rackets' Component={Rackets}>
                        <Route path='Model/:product' Component={Model} /> 
                    </Route>
                    <Route path='/Shuttles' Component={Shuttles}>
                        <Route path='Model/:product' Component={Model} /> 
                    </Route>
                    <Route path='/Footwear' Component={Footwear}>
                        <Route path='Model/:product' Component={Model} /> 
                    </Route>
                    <Route path='/Kits' Component={Kits}>
                        <Route path='Model/:product' Component={Model} /> 
                    </Route>
                </Routes>
                <Footer/>
            </div>
        </>
        </BrowserRouter>
    )
}

export default App
