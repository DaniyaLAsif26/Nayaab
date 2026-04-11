import logo from '../../assets/red.png'
import zomato from '../../assets/zomato.png'
import swiggy from '../../assets/swiggy.png'

export default function OrderHome() {
    return (
        <div className="flex justify-center items-center flex-col mt-15 mb-11">
            <div className="">
                <img src={logo} className='h-12 object-contain translate-y-1' />
            </div>
            <h3 className='font-bold text-[2.5rem] pt-2 font-2 text-center max-[1226px]:max-w-180 px-4 max-[700px]:text-[2.3rem] max-[500px]:text-[2.05rem]'>Elevating Your Experience with Our Products and Services</h3>
            <p className='font-3 text-[1rem] text-[#59391f] max-w-[70%] text-center font-medium max-[500px]:text-[0.92rem]'>Fresh ingredients, mouth-watering, and a passion for good food delivering at your door or ready for pick-up</p>
            <div className="py-9 flex justify-center items-center gap-11 max-[630px]:flex-col max-[630px]:gap-5">
                <a href="https://www.zomato.com/hyderabad/hotel-nayaab-since-1986-charminar"
                    target="_blank"
                    rel="noopener noreferrer"
                > <div className="bg-white h-18 w-70 flex justify-center items-center py-3 px-13 rounded-2xl  shadow-[0px_0px_2px_0px_rgba(0,0,0,1)] cursor-pointer hover:-translate-y-0.5 hover:shadow-lg transition duration-500 max-[360px]:w-50">
                        <img src={zomato} className='h-15 object-contain  max-[450px]:h-7' />
                    </div></a>
                <a href="https://www.swiggy.com/city/hyderabad/hotel-nayaab-charminar-rest99710"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <div className="bg-white h-18 w-70 flex justify-center items-center py-3 px-13 rounded-2xl shadow-[0px_0.0px_2px_0px_rgba(0,0,0,1)] cursor-pointer hover:-translate-y-0.5 hover:shadow-lg transition duration-500 max-[360px]:w-50">
                        <img src={swiggy} className='h-15 object-contain max-[450px]:h-11' />
                    </div>
                </a>
            </div>
        </div>
    )
}