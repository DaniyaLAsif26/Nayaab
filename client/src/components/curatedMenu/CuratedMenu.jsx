import { useEffect, useState } from "react"

import biryani from '../../assets/biryani.png'
import MenuCard from './MenuCard'

import paya from "../../assets/malai-paya.jpg"
import bheja from "../../assets/bheja-fry.jpg"
import khichdi from "../../assets/khichdi.jpg"

export default function CuratedMenu() {

    const [selected, setSelected] = useState(sessionStorage.getItem('menu') || 'Breakfast')

    useEffect(() => {
        sessionStorage.setItem("menu", selected)
    }, [selected])

    const breakfast = [
        { img: paya, dish: "Malai Paya", bio: "A signature rich, creamy trotter soup slow-cooked to a velvety consistency with cashews and cream. It is traditionally paired with fresh Char Koni Naan or Sheermal" },
        { img: bheja, dish: "Bheja Fry", bio: "(Brain Fry), Available in both Black Pepper and Red Chilli variants, this dish is prized for its soft, spongy texture and balanced spices" },
        { img: khichdi, dish: "Khichdi Khatta Kheema", bio: "A classic Hyderabadi comfort meal consisting of lentil rice porridge (Khichdi) served with a tangy tamarind soup (Khatta) and spiced minced mutton (Keema)."},
    ]

    const Lunch =[]
    const Dinner =[]

    const menuOpt = [
        'Breakfast',
        'Lunch',
        'Dinner',
    ]


    return (
        <div className="pt-20 flex justify-center items-center flex-col">
            <div className="">
                <img src={biryani} alt="biryani" className='h-30 translate-y-1.5 max-[860px]:h-27 max-[560px]:h-25' />
            </div>
            <div className="flex flex-col px-3 items-center justify-center">
            <h1 className='font-bold text-[2.7rem] font-2 text-center max-[700px]:text-[2.5rem]'>Our Curated Menu</h1>
            <p className='font-3 font-medium text-[1.05rem] pb-4 max-w-[85%] text-center max-[700px]:text-[1rem]'>At Nayaab Hotel, our curated Hyderabadi menu celebrates authentic flavors and rich traditions, served from breakfast to dinner.</p>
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
            <MenuCard data={breakfast} />
        </div>
    )
}