import hero from '../../assets/hero-1.avif'
import OrangeBtn from '../btn/OrangeBtn.jsx'
import LocationPinIcon from '@mui/icons-material/LocationPin';

const heroBtn = {
    name: "See Location", link: '', pin: true
}

export default function HeroSection() {
    return (
        <div className="flex justify-center items-center px-2 pt-27 flex-col">
            <h1 className="font-black text-[3.25rem] max-w-[50%] text-center  leading-[1.05] font-3">Savor the taste of Perfection</h1>
            <p className="font-semibold text-[1.15rem] pt-3">with specially curated menus for breakfast, lunch & dinner.</p>
            <div className="mt-7 mb-3">
                <OrangeBtn data={heroBtn} />
            </div>
            <div className="pt-6 h-129 w-[90%]">
                <img src={hero} className='h-full w-full rounded-[2.6rem]' />
            </div>
        </div>
    )
}