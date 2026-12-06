import { useEffect } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import logo from '../../assets/red.png';

export default function SideBar({ open, setOpen, links, mapsUrl }) {
    // Lock body scroll while the panel is open
    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [open]);

    const close = () => setOpen(false);

    return (
        <>
            <div
                onClick={close}
                className={`fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            />

            <aside className={`fixed top-0 right-0 z-50 flex h-dvh w-full max-w-xs flex-col bg-cream shadow-2xl transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex items-center justify-between border-b border-dashed border-ink/30 px-6 py-5">
                    <img src={logo} alt="Nayaab Hotel" className="h-9" />
                    <button onClick={close} aria-label="Close menu" className="grid h-9 w-9 place-items-center rounded-full border border-ink cursor-pointer">
                        <CloseIcon fontSize="small" />
                    </button>
                </div>

                <nav className="flex flex-col gap-1 p-4 font-display text-lg font-medium">
                    {links.map(({ label, href, icon }) => (
                        <a key={label} href={href} onClick={close} className="flex items-center gap-4 rounded-xl px-4 py-3 hover:bg-brand/10 hover:text-brand transition-colors">
                            <span className="text-brand">{icon}</span>
                            {label}
                        </a>
                    ))}
                </nav>

                <div className="mt-auto p-6">
                    <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn w-full bg-ink [--btn-shadow:#000]">
                        See Location <LocationOnIcon sx={{ fontSize: 18 }} />
                    </a>
                    <p className="mt-5 text-center text-sm text-ink/60">© 2026 Nayaab Hotel</p>
                </div>
            </aside>
        </>
    );
}
