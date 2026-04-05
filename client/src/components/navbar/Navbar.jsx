import logo from '../../assets/red.png';
import MenuIcon from '@mui/icons-material/Menu';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import { useState } from 'react';
import SideBar from '../sideBar/SideBar';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="w-full bg-[#fff5df] flex items-center justify-center py-2 border-b-2 border-b-gray-500 fixed top-0 left-0 right-0 z-30 font-semibold text-[1.1rem] max-[890px]:text-[1rem] max-[890px]:justify-between max-[890px]:px-9 max-[600px]:px-7 max-[500px]:px-3">
        <div className="flex justify-between items-center min-w-70 max-[860px]:hidden">
          <div>Menu</div>
          <div>About Us</div>
          <div>Gallery</div>
        </div>

        <div className="px-12 cursor-pointer max-[890px]:px-0">
          <a href="/"><img src={logo} alt="" className="h-12 max-[840px]:h-10 max-[400px]:h-9" /></a>
        </div>

        <div className="flex justify-between items-center min-w-70 max-[860px]:hidden">
          <div>Contact Us</div>
          <div>Blogs</div>
          <div>Feedback</div>
        </div>

        {/* Mobile controls */}
        <div className="hidden flex-row gap-3 justify-center items-center max-[860px]:flex">
          <div className="cursor-pointer p-1.5 bg-red-500 rounded-full">
            <RestaurantIcon className="text-[1rem] text-white" />
          </div>
          <button onClick={() => setOpen(true)} className="p-0 bg-transparent border-none cursor-pointer">
            <MenuIcon style={{ fontSize: '2.5rem', color: 'red' }} />
          </button>
        </div>
      </nav>

      <SideBar open={open} setOpen={setOpen} />
    </>
  );
}