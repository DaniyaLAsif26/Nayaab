import CloseIcon from '@mui/icons-material/Close';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CollectionsIcon from '@mui/icons-material/Collections';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import RateReviewOutlinedIcon from '@mui/icons-material/RateReviewOutlined';
import { useEffect } from 'react';

import logo from '../../assets/gradient-2.png';

const navLinks = [
    { label: 'Menu', icon: <RestaurantMenuIcon fontSize="small" /> },
    { label: 'About Us', icon: <InfoOutlinedIcon fontSize="small" /> },
    { label: 'Gallery', icon: <CollectionsIcon fontSize="small" /> },
    { label: 'Contact Us', icon: <PhoneOutlinedIcon fontSize="small" /> },
    { label: 'Blogs', icon: <ArticleOutlinedIcon fontSize="small" /> },
    { label: 'Feedback', icon: <RateReviewOutlinedIcon fontSize="small" /> },
];

export default function SideBar({ open, setOpen }) {

    // Lock body scroll when sidebar is open
    useEffect(() => {
        if (open) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [open]);

    return (
        <>
            {/* Backdrop */}
            <div
                onClick={() => setOpen(false)}
                className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-300
          ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
            />

            {/* Sidebar Panel */}
            <div
                className={`fixed top-0 right-0 h-full w-[50%] max-[650px]:w-[60%] max-[500px]:w-[70%] max-[419px]:w-full z-50  bg-gray-900
          flex flex-col shadow-2xl
          transition-transform duration-300 ease-in-out
          ${open ? 'translate-x-0' : 'translate-x-full'}`}
            >
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-5 border-b border-amber-200">
                    <span className="text-lg font-bold tracking-wide text-gray-800">
                        <img src={logo} alt="Logo" className="h-11 max-[500px]:h-10" />
                    </span>
                    <button
                        onClick={() => setOpen(false)}
                        className="p-1.5 rounded-full hover:bg-amber-100 transition-colors duration-200 text-gray-600"
                    >
                        <CloseIcon fontSize="medium"  sx={{ color: "white"  }} 
     
                        />
                    </button>
                </div>

                {/* Links */}
                <nav className="flex flex-col px-4 py-6 gap-1 text-[1.1rem] font-bold">
                    {navLinks.map(({ label, icon }) => (
                        <a
                            key={label}
                            href="#"
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-5.5 px-4 py-3 rounded-xl text-white font-semibold
                hover:bg-amber-100 hover:text-red-500 transition-all duration-200 group"
                        >
                            <span className="text-red-400 group-hover:text-red-500 transition-colors duration-200">
                                {icon}
                            </span>
                            {label}
                        </a>
                    ))}
                </nav>

                {/* Footer */}
                <div className="mt-auto px-6 py-5 border-t border-amber-200 text-[0.9rem] text-gray-400 text-center">
                    © 2026 Nayaab Hotel
                </div>
            </div>
        </>
    );
}