import InstagramIcon from '@mui/icons-material/Instagram'
import FacebookIcon from '@mui/icons-material/Facebook'
import YouTubeIcon from '@mui/icons-material/YouTube'
import PhoneIcon from '@mui/icons-material/Phone'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import logo from '../../assets/red.png'
import FooterNavigation from "./FooterNavigation"
import FooterEnd from "./FooterEnd"

const INSTAGRAM = 'https://www.instagram.com/hotel_nayaab/'

const quickLinks = ['Home', 'About Us', 'Contact Us', 'Location', 'Menu', 'Gallery', 'Blogs']
const otherLinks = ['Feedback', 'Privacy Policy', 'Terms and Conditions', 'Refund Policy']

const contact = [
    { icon: <PhoneIcon fontSize="small" />, text: '7382049545', href: 'tel:7382049545' },
    { icon: <AccessTimeIcon fontSize="small" />, text: 'Open 5AM - 11PM' },
    { icon: <InstagramIcon fontSize="small" />, text: '@hotel_nayaab', href: INSTAGRAM },
]

const socials = [
    { icon: <InstagramIcon />, label: 'Instagram', href: INSTAGRAM },
    { icon: <FacebookIcon />, label: 'Facebook', href: '#' },
    { icon: <YouTubeIcon />, label: 'YouTube', href: '#' },
]

const Circle = ({ children }) => (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-white sm:h-10 sm:w-10">{children}</span>
)

export default function Footer() {
    return (
        <footer id="contact" className="px-4 pt-6 sm:pt-8">
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 pb-10 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-10">
                <div className="col-span-2 sm:col-span-1">
                    <img src={logo} alt="Nayaab Hotel" className="h-9 sm:h-10" />
                    <p className="mt-3 max-w-xs text-sm text-ink/80 sm:mt-4 sm:text-base">Where Flavor Meets Tradition. Serving Authentic Hyderabadi Cuisine — Every Bite, A Timeless Experience.</p>
                    <div className="mt-4 flex gap-3 sm:mt-5">
                        {socials.map(s => (
                            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="hover:opacity-80">
                                <Circle>{s.icon}</Circle>
                            </a>
                        ))}
                    </div>
                </div>

                <FooterNavigation head="Quick Links" links={quickLinks} />
                <FooterNavigation head="Other Links" links={otherLinks} />

                <div className="col-span-2 sm:col-span-1">
                    <h3 className="font-display text-lg font-semibold sm:text-xl">Contact</h3>
                    <ul className="mt-4 space-y-3 text-sm sm:mt-5 sm:space-y-4 sm:text-base">
                        {contact.map(c => (
                            <li key={c.text}>
                                <a href={c.href} target={c.href?.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="flex items-center gap-3 hover:text-brand">
                                    <Circle>{c.icon}</Circle>{c.text}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <h3 className="mt-6 font-display text-lg font-semibold sm:mt-8 sm:text-xl">Subscribe for updates</h3>
                    <form onSubmit={e => e.preventDefault()} className="mt-3 flex max-w-sm rounded-full border border-ink bg-white p-1 sm:mt-4">
                        <input type="email" placeholder="Enter Email" className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none" />
                        <button className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white hover:bg-brand cursor-pointer">Subscribe</button>
                    </form>
                </div>
            </div>
            <FooterEnd />
        </footer>
    )
}
