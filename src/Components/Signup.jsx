import { NavLink } from "react-router-dom"
import racketBackground from './../assets/RacketBackground.webp'

const SignUp  = () =>{
    return(
        <>
            <div
                style={{backgroundImage: `url(${racketBackground})`}}
                className="w-full h-full absolute flex items-center justify-center"
            >
                <form>
                    <div className="signUpForm bg-white/50 w-120 h-130 rounded-2xl backdrop-blur-xl flex flex-col space-y-4 justify-center items-center">
                        <div className="title">
                            <h1 className="text-3xl font-bold text-white pb-5">Sign Up</h1>
                        </div>
                        <div className="FirstNameInput">
                            <input className="bg-white w-100 h-9 rounded-md placeholder:pl-2 placeholder:font-medium placeholder:text-sm" required type="text" placeholder="First Name" />
                        </div>
                        <div className="LastNameInput">
                            <input className="bg-white pl-2 w-100 h-9 rounded-md placeholder:font-medium placeholder:text-sm" required type="text" placeholder="Last Name" />
                        </div>
                        <div  className="Email">
                            <input className="bg-white w-100 h-9 rounded-md pl-2 placeholder:font-medium placeholder:text-sm" required type="email" placeholder="Email" /> 
                        </div>
                        <div className="Password">
                            <input className="bg-white w-100 h-9 rounded-md pl-2 placeholder:font-medium placeholder:text-sm" required type="password" placeholder="Password" />
                        </div>
                        <div className="confirmPassword">
                            <input className="bg-white w-100 h-9 rounded-md pl-2 placeholder:font-medium placeholder:text-sm" required type="password" placeholder="Confirm Password" />
                        </div>
                        <div className="checkBox w-100">
                            <input type="checkbox" name="box" id="" />
                            <label className="text-white" htmlFor="box"> I agree to all <span className="text-gray-700"> <a href="#">terms and conditions.</a></span></label>
                        </div>
                        <div className="SubmitButton">
                            <button className="bg-gray-700 w-100 h-9 rounded-md text-white hover:cursor-pointer hover:text-gray-400 active:text-amber-50 transition-all duration-150 " type="submit">Sign Up</button>
                        </div>
                        <div className="footer">
                            <p className="text-white">Aleady Have An Account? <span className="text-gray-700"><NavLink to={'/Login'}>Login</NavLink></span></p>
                        </div>
                    </div>
                </form>
            </div>
        </>
    )
}

export default SignUp