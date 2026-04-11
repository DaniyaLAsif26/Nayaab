import { useEffect, useState } from "react"

import biryani from '../../assets/biryani.png'
import MenuCard from './MenuCard'

import paya from "../../assets/malai-paya.jpg"
import bheja from "../../assets/bheja-fry.jpg"
import khichdi from "../../assets/khichdi.jpg"

import biryani1 from "../../assets/biryani.jpg"
import ghost from "../../assets/ghost.webp"
import murg from "../../assets/murg.jpg"

import six from "../../assets/65.jpg"
import apricot from "../../assets/apricot.jpg"


export default function CuratedMenu() {

    const [selected, setSelected] = useState(sessionStorage.getItem('menu') || 'Breakfast')

    useEffect(() => {
        sessionStorage.setItem("menu", selected)
    }, [selected])

    const Breakfast = [
        { img: paya, dish: "Malai Paya", bio: "A signature rich, creamy trotter soup slow-cooked to a velvety consistency with cashews and cream. It is traditionally paired with fresh Char Koni Naan or Sheermal" },
        { img: bheja, dish: "Bheja Fry", bio: "(Brain Fry), Available in both Black Pepper and Red Chilli variants, this dish is prized for its soft, spongy texture and balanced spices" },
        { img: khichdi, dish: "Khichdi Khatta Kheema", bio: "A classic Hyderabadi comfort meal consisting of lentil rice porridge (Khichdi) served with a tangy tamarind soup (Khatta) and spiced minced mutton (Keema)." },
    ]

    const Lunch = [
        { img: biryani1, dish: "Mutton Biryani", bio: "Our authentic Hyderabadi Mutton Biryani is a fan favourite, featuring fragrant basmati rice and tender, marinated meat." },
        { img: ghost, dish: "Mutton Talahua Gosht", bio: "A semi-dry, smoky dish where mutton is pan-fried with mustard seeds, cumin, and a depth of traditional spices." },
        { img: murg, dish: "Dum Ka Murgh ", bio: "A slow-cooked, marinated meat dish prepared in a rich, mildly spicy poppy seed and cashew gravy." },
    ]
    const Dinner = [
        { img: murg, dish: "Nayaab Special Chicken/Mutton", bio: " A boneless preparation featuring meat cooked in a luxurious, creamy cashew-based gravy." },
        { img: six, dish: "Chicken 65", bio: "A legendary Hyderabadi starter—spicy, deep-fried boneless chicken tempered with curry leaves and green chillies." },
        { img: apricot, dish: "Apricot Delight", bio: "(Qubani Ka Meetha): End your day with this famous dessert made from stewed apricots, often topped with fresh cream (malai) or custard." },
    ]

    const menuData = {
        Breakfast,
        Lunch,
        Dinner
    }

    const menuOpt = [
        'Breakfast',
        'Lunch',
        'Dinner',
    ]


    return (
        <div className="pt-15 flex justify-center items-center flex-col">
            <div className="">
                <img src={biryani} alt="biryani" className='h-30 translate-y-1.5 max-[860px]:h-27 max-[560px]:h-25' />
            </div>
            <div className="flex flex-col px-3 items-center justify-center">
                <h1 className='font-bold text-[2.7rem] font-2 text-center max-[700px]:text-[2.5rem] max-[500px]:text-[2.25rem]'>Our Curated Menu</h1>
                <p className='font-3 font-medium text-[1.05rem] pb-4 max-w-[85%] text-center max-[700px]:text-[1rem] max-[500px]:text-[0.95rem]'>At Nayaab Hotel, our curated Hyderabadi menu celebrates authentic flavors and rich traditions, served from breakfast to dinner.</p>
            </div>
            <div className="flex gap-[1.85rem] font-semibold mt-2 p-2 px-3 text-[1.1rem] bg-[#ffd791] rounded-full max-[500px]:text-[1rem] max-[400px]:gap-4 max-[330px]:gap-2 max-[318px]:text-[0.8rem]">
                {menuOpt.map((item, index) =>
                    <>
                        <div
                            key={index}
                            onClick={() => setSelected(item)}
                            className={`menu-options cursor-pointer ${selected === item ? "menu-options-selected" : ""}`}
                        >
                            {item}
                        </div>
                    </>
                )}
            </div>
            {selected &&
                <MenuCard data={menuData[selected]} />
            }
        </div>
    )
}