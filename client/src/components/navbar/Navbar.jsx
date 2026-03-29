import logo from '../../assets/red.png'

export default function Navbar() {
    return (
        <nav className="h-auto w-full bg-[#fff5df] flex  items-center justify-center px-26 py-2 border-b-2 border-b-gray-500 fixed top-0 left-0 z-1 font-5">
            <div className="flex justify-between items-center text-[1.1rem] font-bold min-w-70 ">
                <div className="">Menu</div>
                <div className="">About Us</div>
                <div className="">Gallery</div>
            </div>
            <div className="px-12">
                <img src={logo} alt="" className='h-12' />
            </div>
            <div className="flex justify-between items-center text-[1.1rem] font-bold min-w-70">
                <div className="">Contact Us</div>
                <div className="">Blogs</div>
                <div className="">Feedback</div>
            </div>
        </nav>
    )
}