import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import logo from '../assets/Victor.gif'


const Home = ()=>{
    const player = useSelector((state)=>(state.productData.players))
    const [currentIndex, setIndex] = useState(0)
    const images=[]
    useEffect(() => {
        player.forEach((p) => {
            const img = new Image();
            img.src = p.image;
        });
    }, []);
    console.log(images)
    useEffect(()=>{
        if (!player || player.length === 0) return;
        const timer = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % player.length)
        }, 5000);
        return () => clearInterval(timer);
    },[player])
    if (!player || player.length === 0) {
        return <div className="bg-black h-screen w-full">Loading...</div>;
    }
    const currentPlayer = player[currentIndex]
    return(
        <>
            <div className="home w-full h-full relative min-h-screen grid grid-cols-2 bg-black">
            <div
                key={currentIndex}
                style={{ backgroundImage: `url(${currentPlayer.image})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}
                className="player-transition grayscale-85 absolute inset-0"
            />
            <div className='relative flex justify-center items-center px-10'>
                <h1 className='text-white italic text-3xl font-bold'><span>" </span>{currentPlayer.statement}<span> "</span></h1>
            </div>
            <div className='relative search flex justify-center lg:w-130 items-center md:w-70'>
                <img src={logo} alt='logo'/>
            </div>

        </div>
        </>
    )
}

export default Home