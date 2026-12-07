import logo from '../../assets/red.png'
import zomato from '../../assets/zomato.png'
import swiggy from '../../assets/swiggy.png'
import murg from '../../assets/murg.jpg'
import apricot from '../../assets/apricot.jpg'
import heart from '../../assets/heart.png'

const partners = [
    { name: 'Zomato', img: zomato, size: 'h-5 sm:h-6', href: 'https://www.zomato.com/hyderabad/hotel-nayaab-since-1986-charminar' },
    { name: 'Swiggy', img: swiggy, size: 'h-8 sm:h-10', href: 'https://www.swiggy.com/city/hyderabad/hotel-nayaab-charminar-rest99710' },
]

export default function OrderHome() {
    return (
        <section id="order" className="section">
            <div className="mx-auto mb-8 max-w-6xl border-t-2 border-dashed border-ink/30 sm:mb-12" />

            <div className="relative mx-auto max-w-6xl text-center">
                <img src={murg} alt="" className="hidden lg:block absolute left-0 top-6 w-36 aspect-square rounded-2xl border-2 border-white object-cover shadow-lg -rotate-6" />
                <div className="hidden lg:block absolute right-0 top-6 w-36 rotate-6">
                    <img src={apricot} alt="" className="aspect-square w-full rounded-2xl border-2 border-white object-cover shadow-lg" />
                    <img src={heart} alt="" className="absolute -bottom-5 -left-6 w-14" />
                </div>

                <img src={logo} alt="Nayaab Hotel" className="mx-auto h-8 sm:h-10" />
                <h2 className="section-title mx-auto mt-3 max-w-2xl sm:mt-4">Elevating Your Experience with Our Products and Services</h2>
                <p className="section-text max-w-xl">Fresh ingredients, mouth-watering, and a passion for good food delivering at your door or ready for pick-up</p>

                <div className="mx-auto mt-6 flex max-w-md justify-center gap-3 sm:mt-9 sm:gap-4">
                    {partners.map(p => (
                        <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`Order on ${p.name}`}
                            className="grid h-12 flex-1 place-items-center rounded-full sm:h-14 border border-ink bg-white shadow-[0_4px_0_var(--color-ink)] transition-all hover:translate-y-0.5 hover:shadow-[0_2px_0_var(--color-ink)]">
                            <img src={p.img} alt={p.name} className={`object-contain ${p.size}`} />
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}
