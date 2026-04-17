import about1 from '../assets/about1.png'
import about2 from '../assets/about2.png'
import about3 from '../assets/about3.png'
import about4 from '../assets/about4.png'
import about5 from '../assets/about5.png'
import about6 from '../assets/about6.png'
import about7 from '../assets/about7.png'
import about8 from '../assets/about8.png'
import about9 from '../assets/about.png'

const About = () =>{
    return(
        <>
            <div className="grid grid-cols-2">
                <img src={about1} alt='img'/>
                <img src={about2} alt="img" />
            </div>
            <div className='AboutUS'>
                <h1 className='text-center text-3xl font-bold py-12'>ABOUT US</h1>
                <p className='text-sm px-24 py-4'>Founded in 1968, VICTOR has been dedicated to the research and development of badminton rackets, shoes, apparel, and related equipment. VICTOR products are well-received in over 60 regions across five continents</p>
                <p className='text-sm px-24 py-4'>As the official partner of the Badminton World Federation (BWF) and Badminton Asia (BA), VICTOR collaborates with top players worldwide, demonstrating its commitment to advancing badminton and increasing its global popularity.</p>
                <p className='text-sm px-24 py-4'>"Achieving anything close to perfection requires continuous improvement and innovation. With this in mind, we have dedicated ourselves to building VICTOR into what it is today." – Den Li Chen, Founder of VICTOR.</p>
            </div>
            <div className="grid grid-cols-3 px-24 space-x-3 pt-8">
                <img className='scale-95' src={about3} alt='img'/>
                <img className='scale-95' src={about4} alt="img" />
                <img className='scale-95' src={about5} alt="img" />
            </div>
            <div className='mission'>
                <h1 className='text-center text-3xl font-bold py-12'>OUR MISSION</h1>
                <p className='text-sm px-24 py-4'>Making badminton sport greater, stronger, and loved by people around the world.</p>
            </div>
            <div className="grid grid-cols-3 px-24  pt-8 pl-80">
                <img className='px-2' src={about6} alt='img'/>
                <img className='px-2' src={about7} alt="img" />
            </div>
            <div className='spirit'>
                <h1 className='text-center text-3xl font-bold py-12'>OUR SPIRIT</h1>
                <p className='text-sm px-24 py-4'>READY TO WIN 
– Always ready for challenges, unleash your full potential, and seize victory!</p>
            </div>
            <div className="grid grid-cols-2 px-24 space-x-3 pt-8 overflow-hidden">
                <img  src={about8} alt='img'/>
                <img  src={about9} alt="img" />
            </div>
            <div className='AboutUS'>
                <h1 className='text-center text-3xl font-bold py-12'>OFFICIAL PARTNER</h1>
                <ul className='text-sm px-24 py-4'>
                    <li>Badminton World Federation (BWF)</li>
                    <li>Badminton Asia</li>
                    <li>Badminton Oceania</li>
                    <li>Badminton Denmark</li>
                    <li>Fédération Française Badminton</li>
                    <li>Badminton Indonesia</li>
                    <li>Badminton Korea Association</li>
                </ul>
            </div>
        </>
    )
}

export default About