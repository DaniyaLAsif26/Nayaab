import { useEffect, useState } from "react"
import MenuCard from './MenuCard'
import biryaniIcon from '../../assets/biryani.png'
import paya from "../../assets/malai-paya.jpg"
import bheja from "../../assets/bheja-fry.jpg"
import khichdi from "../../assets/khichdi.jpg"
import biryani from "../../assets/biryani.jpg"
import ghost from "../../assets/ghost.webp"
import murg from "../../assets/murg.jpg"
import six from "../../assets/65.jpg"
import apricot from "../../assets/apricot.jpg"

const menu = {
    Breakfast: [
        { img: paya, dish: "Malai Paya", bio: "A signature rich, creamy trotter soup slow-cooked to a velvety consistency with cashews and cream. It is traditionally paired with fresh Char Koni Naan or Sheermal" },
        { img: bheja, dish: "Bheja Fry", bio: "(Brain Fry), Available in both Black Pepper and Red Chilli variants, this dish is prized for its soft, spongy texture and balanced spices" },
        { img: khichdi, dish: "Khichdi Khatta Kheema", bio: "A classic Hyderabadi comfort meal consisting of lentil rice porridge (Khichdi) served with a tangy tamarind soup (Khatta) and spiced minced mutton (Keema)." },
    ],
    Lunch: [
        { img: biryani, dish: "Mutton Biryani", bio: "Our authentic Hyderabadi Mutton Biryani is a fan favourite, featuring fragrant basmati rice and tender, marinated meat." },
        { img: ghost, dish: "Mutton Talahua Gosht", bio: "A semi-dry, smoky dish where mutton is pan-fried with mustard seeds, cumin, and a depth of traditional spices." },
        { img: murg, dish: "Dum Ka Murgh", bio: "A slow-cooked, marinated meat dish prepared in a rich, mildly spicy poppy seed and cashew gravy." },
    ],
    Dinner: [
        { img: murg, dish: "Nayaab Special Chicken/Mutton", bio: "A boneless preparation featuring meat cooked in a luxurious, creamy cashew-based gravy." },
        { img: six, dish: "Chicken 65", bio: "A legendary Hyderabadi starter—spicy, deep-fried boneless chicken tempered with curry leaves and green chillies." },
        { img: apricot, dish: "Apricot Delight", bio: "(Qubani Ka Meetha): End your day with this famous dessert made from stewed apricots, often topped with fresh cream (malai) or custard." },
    ],
}

export default function CuratedMenu() {
    const [selected, setSelected] = useState(() => sessionStorage.getItem('menu') || 'Breakfast')

    useEffect(() => {
        sessionStorage.setItem('menu', selected)
    }, [selected])

    return (
        <section id="menu" className="section">
            <img src={biryaniIcon} alt="" className="mx-auto h-20 sm:h-28" />
            <h2 className="section-title mt-2">Our Curated Menu</h2>
            <p className="section-text">At Nayaab Hotel, our curated Hyderabadi menu celebrates authentic flavors and rich traditions, served from breakfast to dinner.</p>

            <div className="mx-auto mt-5 flex w-fit gap-1.5 rounded-full bg-[#fde7c8] p-1.5 font-display text-sm sm:mt-6 sm:gap-2 sm:text-base">
                {Object.keys(menu).map(item => (
                    <button
                        key={item}
                        onClick={() => setSelected(item)}
                        className={`rounded-full border border-ink px-4 py-1.5 sm:px-6 sm:py-2 transition-colors cursor-pointer ${selected === item ? 'bg-ink text-white' : 'bg-white hover:bg-ink/5'}`}
                    >
                        {item}
                    </button>
                ))}
            </div>

            <MenuCard key={selected} data={menu[selected]} />
        </section>
    )
}
