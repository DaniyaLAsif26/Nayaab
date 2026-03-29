import logo from '../../assets/red.png'
import MenuIcon from '@mui/icons-material/Menu';
import RestaurantIcon from '@mui/icons-material/Restaurant';

export default function Navbar() {
    return (
        // <nav className="w-full bg-[#fff5df] flex  items-center justify-center py-2 border-b-2 border-b-gray-500 fixed top-0  left-0 right-0 z-10 font-semibold text-[1.1rem] max-[890px]:text-[1rem] max-[890px]:justify-between max-[890px]:px-12 max-[600px]:px-7 max-[500px]:px-3">
        //     <div className="flex justify-between items-center min-w-70 max-[860px]:hidden">
        //         <div className="">Menu</div>
        //         <div className="">About Us</div>
        //         <div className="">Gallery</div>
        //     </div>
        //     <div className="px-12 cursor-pointer max-[890px]:px-0">
        //         <a href="/"><img src={logo} alt="" className='h-12' /></a>
        //     </div>
        //     <div className="flex justify-between items-center   min-w-70 max-[860px]:hidden">
        //         <div className="">Contact Us</div>
        //         <div className="">Blogs</div>
        //         <div className="">Feedback</div>
        //     </div>
        //     {/* side bar */}
        //     <div className="hidden flex-row gap-3 justify-center items-center max-[860px]:flex">
        //         <div className="cursor-pointer p-2 bg-red-500 rounded-full">
        //             <RestaurantIcon style={{ fontSize: "1.7rem", color: "white" }} />
        //         </div>
        //         <div className="">
        //             <MenuIcon style={{ fontSize: "2.7rem", color: "red" }} />
        //         </div>
        //     </div>
        // </nav>
        <nav className=' h-15 w-full bg-black flex  items-center justify-center py-2 border-b-2 border-b-gray-500 fixed top-0  left-0 right-0 z-10'>
            <div className="px-12 cursor-pointer max-[890px]:px-0">
                <a href="/"><img src={logo} alt="" className='h-12' /></a>
            </div>
        </nav>
    )
}