import { NavLink } from "react-router-dom"
import racketBackground from './../assets/lindannew.jpg'

const Login  = () =>{
    return(
        <>
            <div
            style={{backgroundImage: `url(${racketBackground})`}}
                className="w-full h-full absolute flex items-center justify-center"
            >
                <form>
                    <div className="signUpForm bg-white/50 w-120 h-100 rounded-2xl backdrop-blur-xl flex flex-col space-y-4 justify-center items-center">
                        <div className="title">
                            <h1 className="text-3xl font-bold text-white pb-5">Login</h1>
                        </div>
                        <div className="nameInput">
                            <input className="bg-white w-100 h-9 rounded-md placeholder:pl-2 placeholder:font-medium placeholder:text-sm" required type="text" placeholder="Full Name" />
                        </div>
                        <div  className="Email">
                            <input className="bg-white w-100 h-9 rounded-md placeholder:pl-2 placeholder:font-medium placeholder:text-sm" required type="email" placeholder="Email" /> 
                        </div>
                        <div className="Password">
                            <input className="bg-white w-100 h-9 rounded-md placeholder:pl-2 placeholder:font-medium placeholder:text-sm" required type="password" placeholder="Password" />
                        </div>
                        <div className="SubmitButton">
                            <button className="bg-gray-700 w-100 h-9 rounded-md text-white hover:cursor-pointer hover:text-gray-400 active:text-amber-50 transition-all duration-150 " type="submit">Log In</button>
                        </div>
                        <div className="footer">
                            <p className="text-white">Don't have an account? <span className="text-gray-700"><NavLink to={'/Signup'}>Sign Up</NavLink></span></p>
                        </div>
                    </div>
                </form>
            </div>
        </>
    )
}

export default Login