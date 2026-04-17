import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import victorLogo from './assets/victor.png'

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [productsOpen, setProductsOpen] = useState(false)

    return (
        <>
            <nav className="Navbar relative z-200 flex justify-between bg-gray-700 h-13 items-center pr-4">
                <div className="logo pl-3 flex items-center space-x-1 font-bold">
                    <a href="https://www.victorsport.com/">
                        <img className='h-10' src={victorLogo} alt="Logo" />
                    </a>
                    <h3 className='text-amber-50 text-xl'>VICTOR</h3>
                </div>
                <div className='search hidden md:block'>
                    <input className='border border-white rounded-sm text-white placeholder:font-medium placeholder:text-sm placeholder:text-white h-8 w-60 lg:w-100 px-3' type="text" placeholder='search' />
                </div>
                <ul className="hidden md:flex space-x-4 text-amber-50 text-lg items-center">
                    <li><NavLink to={'/'} className='hover:text-gray-400 transition-all duration-200'>HOME</NavLink></li>
                    <li><NavLink to={'/About'} className='hover:text-gray-400 transition-all duration-200'>ABOUT US</NavLink></li>
                    <div className='relative group'>
                        <li><span className='cursor-pointer hover:text-gray-400 transition-all duration-150'>PRODUCTS</span></li>
                        <div className="opacity-0 group-hover:opacity-100 bg-gray-700 rounded absolute w-25 text-center top-full pb-2 transition-all duration-250 z-30">
                            <ul>
                                <li className='hover:border-b hover:border-amber-50'><NavLink to={"/Rackets"} className='hover:text-gray-400 transition-all duration-200'>Rackets</NavLink></li>
                                <li className='hover:border-y hover:border-amber-50'><NavLink to={"/Shuttles"} className='hover:text-gray-400 transition-all duration-200'>Shuttles</NavLink></li>
                                <li className='hover:border-y hover:border-amber-50'><NavLink to={"/Footwear"} className='hover:text-gray-400 transition-all duration-200'>Footwear</NavLink></li>
                                <li className='hover:border-t hover:border-amber-50'><NavLink to={"/Kits"} className='hover:text-gray-400 transition-all duration-200'>Kits</NavLink></li>
                            </ul>
                        </div>
                    </div>
                    <li><NavLink to={"/Login"} className='hover:text-gray-400 transition-all duration-200'>LOGIN</NavLink></li>
                </ul>
                <button
                    className='md:hidden text-amber-50 focus:outline-none hover:cursor-pointer'
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <div className={`w-6 h-0.5 bg-amber-50 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
                    <div className={`w-6 h-0.5 bg-amber-50 my-1 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                    <div className={`w-6 h-0.5 bg-amber-50 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
                </button>
            </nav>
            <div className={`md:hidden bg-gray-700 text-amber-50 overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className='px-4 pt-3'>
                    <input className='w-full border border-white rounded-sm text-white placeholder:text-white placeholder:text-sm h-8 px-3' type="text" placeholder='search' />
                </div>

                <ul className='flex flex-col px-4 py-3 space-y-3 text-lg'>
                    <li><NavLink to={'/'} onClick={() => setMenuOpen(false)} className='hover:text-gray-400 transition-all duration-200'>HOME</NavLink></li>
                    <li><NavLink to={'/About'} onClick={() => setMenuOpen(false)} className='hover:text-gray-400 transition-all duration-200'>ABOUT US</NavLink></li>
                    <li>
                        <button onClick={() => setProductsOpen(!productsOpen)} className='flex items-center hover:cursor-pointer space-x-1 hover:text-gray-400 transition-all duration-200'>
                            <span>PRODUCTS</span>
                            <span className={`transition-transform duration-200 ${productsOpen ? 'rotate-180' : ''}`}>▾</span>
                        </button>
                        <ul className={`pl-4 mt-2 space-y-2 text-base overflow-hidden transition-all duration-300 ${productsOpen ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}>
                            <li><NavLink to={"/Rackets"} onClick={() => setMenuOpen(false)} className='hover:text-gray-400 transition-all duration-200'>Rackets</NavLink></li>
                            <li><NavLink to={"/Shuttles"} onClick={() => setMenuOpen(false)} className='hover:text-gray-400 transition-all duration-200'>Shuttles</NavLink></li>
                            <li><NavLink to={"/Footwear"} onClick={() => setMenuOpen(false)} className='hover:text-gray-400 transition-all duration-200'>Footwear</NavLink></li>
                            <li><NavLink to={"/Kits"} onClick={() => setMenuOpen(false)} className='hover:text-gray-400 transition-all duration-200'>Kits</NavLink></li>
                        </ul>
                    </li>

                    <li><NavLink to={"/Login"} onClick={() => setMenuOpen(false)} className='hover:text-gray-400 transition-all duration-200'>LOGIN</NavLink></li>
                </ul>
            </div>
        </>
    )
}

export default Navbar