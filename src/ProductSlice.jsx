import { createSlice } from "@reduxjs/toolkit"
import id1 from './assets/id1.png'
import id2 from './assets/id2.png'
import id3 from './assets/id3.png'
import id4 from './assets/id4.png'
import id5 from './assets/id5.png'
import id6 from './assets/id6.png'
import id7 from './assets/id7.png'
import id8 from './assets/id8.png'
import id9 from './assets/id9.png'
import id10 from './assets/id10.png'
import id11 from './assets/id11.png'
import id12 from './assets/id12.png'
import id13 from './assets/id13.png'
import id14 from './assets/id14.png'
import id15 from './assets/id15.png'
import id16 from './assets/id16.png'
import id17 from './assets/id17.png'
import id18 from './assets/id18.png'
import id19 from './assets/id19.png'
import id20 from './assets/id20.png'
import id21 from './assets/id21.png'
import id22 from './assets/id22.png'
import id23 from './assets/id23.png'
import id24 from './assets/id24.png'
import id25 from './assets/id25.png'
import id26 from './assets/id26.png'
import id27 from './assets/id27.png'
import id28 from './assets/id28.png'
import id29 from './assets/id29.png'
import id30 from './assets/id30.png'
import id31 from './assets/id31.png'
import id32 from './assets/id32.png'
import leechong from './assets/leechong.avif'
import hidayat from './assets/taufeeq.avif'
import lizi from './assets/liinew.jpg'
import axelson from './assets/victor.avif'
import lindan from './assets/lindanfinal.png'


const initialState = {
    rackets: [
        { id: 1, image:id1, name: "Thruster Spider-Man", price: 210, description: "Limited edition Power racket with Free Core technology." },
        { id: 2, image:id2, name: "Thruster Ryuga II", price: 195, description: "Lee Zii Jia's choice for explosive attacking play." },
        { id: 3, image:id3, name: "Auraspeed 90K II", price: 185, description: "High-speed frame for rapid-fire drives and flat exchanges." },
        { id: 4, image:id4, name: "DriveX 10 Metallic", price: 200, description: "Innovative metallic carbon fiber for ultimate control." },
        { id: 5, image:id5, name: "Auraspeed Hypersonic", price: 190, description: "Thin frame design for the fastest swing speed in the lineup." },
        { id: 6, image:id6, name: "Thruster F Claw", price: 180, description: "Tai Tzu Ying edition optimized for accurate placement." },
        { id: 7, image:id7, name: "DriveX 9X", price: 175, description: "All-around performance with a focus on stable defense." },
        { id: 8, image:id8, name: "Victor JetSpeed S12 II", price: 170, description: "Classic speed series updated for modern fast-paced play." }
    ],
    shuttles: [
        { id: 9, image:id9, name: "Master No. 1", price: 35, description: "BWF approved tournament grade goose feather shuttles." },
        { id: 10, image:id10, name: "Master No. 3", price: 30, description: "High-quality feathers for professional training sessions." },
        { id: 11, image:id11, name: "Gold No. 1", price: 28, description: "Durable duck feather shuttles for club level play." },
        { id: 12, image:id12, name: "Champion No. 1", price: 32, description: "Premium feathers optimized for flight consistency." },
        { id: 13, image:id13, name: "Nylon Shuttle 3000", price: 15, description: "High-durability yellow nylon shuttles for beginners." },
        { id: 14, image:id14, name: "Nylon Shuttle 2000", price: 14, description: "Stable flight performance for recreational outdoor play." },
        { id: 15, image:id15, name: "Master Ace", price: 40, description: "The top-tier international tournament feather shuttle." },
        { id: 16, image:id16, name: "Service Feather", price: 22, description: "Cost-effective feather shuttles for repetitive drills." }
    ],
    footwear: [
        { id: 17, image:id17, name: "P9200II TD", price: 110, description: "Classic stability shoe with upgraded shock absorption." },
        { id: 18, image:id18, name: "A780 Lightweight", price: 95, description: "Breathable and light for maximum agility on court." },
        { id: 19, image:id19, name: "S82III Speed", price: 125, description: "Carbon power plate for better energy return during jumps." },
        { id: 20, image:id20, name: "P9600 Wide", price: 130, description: "Maximum cushioning and extra width for comfort." },
        { id: 21, image:id21, name: "A970 NitroLite", price: 145, description: "Nitrogen-infused foam for ultra-responsive footwork." },
        { id: 22, image:id22, name: "P8500II Heritage", price: 120, description: "Iconic lateral support design favored by top pro players." },
        { id: 23, image:id23, name: "VG11 Active", price: 85, description: "Great entry-level court shoe with non-marking rubber." },
        { id: 24, image:id24, name: "A930 Performance", price: 105, description: "Wrap-around fit for enhanced ankle stability." }
    ],
    kits: [
        { id: 25, image:id25, name: "BR9612 Rectangle Bag", price: 85, description: "Professional 12-pack bag with thermal compartments." },
        { id: 26, image:id26, name: "BR3022 Backpack", price: 55, description: "Ergonomic backpack with dedicated racket holder." },
        { id: 27, image:id27, name: "Victor GR233 Grip", price: 5, description: "Super absorbent overgrip for maximum sweat control." },
        { id: 28, image:id28, name: "VBS-66 Nano String", price: 12, description: "High elasticity string for great repulsion power." },
        { id: 29, image:id29, name: "VBS-68 Control String", price: 12, description: "Durable string designed for precise net shots." },
        { id: 30, image:id30, name: "Victor Wristband", price: 8, description: "High-density cotton for sweat management." },
        { id: 31, image:id31, name: "Double Zip Tournament Bag", price: 75, description: "Spacious bag with separate shoe compartment." },
        { id: 32, image:id32, name: "Premium Court Towel", price: 18, description: "Large 100% cotton towel with Victor branding." }
    ],
    players:[
        {id: 33, image:lindan, name:'Lin Dan', statement:"I want to be the champion. I want to win every match. This is my goal, and it will never change."},
        {id: 34, image:leechong, name:'Lee Chong Wie', statement:"If we dare to win, we should also dare to lose."},
        {id: 35, image:lizi, name:'Lee Zi Jie', statement:"Everyone has their own journey. I just want to be myself and prove what I can do on the court."},
        {id: 36, image:axelson, name:'Victor Axelsen', statement:"If you want to reach the top, you have to be willing to do the work that others aren't willing to do."},
        {id: 37, image:hidayat, name:'Taufeeq Hidayat', statement:"Winning or losing is part of the game. The most important thing is that you give your best and enjoy the process."}
    ]
}

const ProductSlice = createSlice({
    name: 'Products',
    initialState,
    reducers:{}
})

export default ProductSlice.reducer