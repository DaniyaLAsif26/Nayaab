import { useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CollectionsIcon from '@mui/icons-material/Collections';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import RateReviewOutlinedIcon from '@mui/icons-material/RateReviewOutlined';
import logo from '../../assets/red.png';
import SideBar from '../sideBar/SideBar';

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Hotel+Nayaab+Charminar+Hyderabad';

const links = [
  { label: 'Menu', href: '#menu', icon: <RestaurantMenuIcon fontSize="small" /> },
  { label: 'About Us', href: '#about', icon: <InfoOutlinedIcon fontSize="small" /> },
  { label: 'Gallery', href: '#', icon: <CollectionsIcon fontSize="small" /> },
  { label: 'Contact Us', href: '#contact', icon: <PhoneOutlinedIcon fontSize="small" /> },
  { label: 'Blogs', href: '#blogs', icon: <ArticleOutlinedIcon fontSize="small" /> },
  { label: 'Feedback', href: '#reviews', icon: <RateReviewOutlinedIcon fontSize="small" /> },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 px-3 py-3 sm:px-6">
        <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-ink/15 bg-white/90 py-2 pl-4 pr-2 shadow-[0_8px_24px_-8px_rgba(36,19,6,0.25)] backdrop-blur sm:pl-6">
          <a href="/"><img src={logo} alt="Nayaab Hotel" className="h-8 sm:h-9" /></a>

          <ul className="hidden lg:flex items-center gap-7 font-display font-medium">
            {links.map(({ label, href }) => (
              <li key={label}><a href={href} className="hover:text-brand transition-colors">{label}</a></li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href="#order" aria-label="Order online" className="grid h-10 w-10 place-items-center rounded-full border border-ink hover:bg-ink hover:text-white transition-colors">
              <RestaurantIcon fontSize="small" />
            </a>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 font-display text-sm font-medium text-white hover:bg-brand transition-colors">
              See Location <LocationOnIcon sx={{ fontSize: 18 }} />
            </a>
            <button onClick={() => setOpen(true)} aria-label="Open menu" className="lg:hidden grid h-10 w-10 place-items-center rounded-full bg-brand text-white cursor-pointer">
              <MenuIcon />
            </button>
          </div>
        </nav>
      </header>

      {/* Kept outside the header: the nav's backdrop-blur would trap fixed children */}
      <SideBar open={open} setOpen={setOpen} links={links} mapsUrl={MAPS_URL} />
    </>
  );
}
