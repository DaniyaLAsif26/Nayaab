import logo from '../../assets/red.png'
import zomato from '../../assets/zomato.png'
import swiggy from '../../assets/swiggy.png'
import murg from '../../assets/murg.jpg'
import apricot from '../../assets/apricot.jpg'
import heart from '../../assets/heart.png'

const partners = [
    { name: 'Zomato', img: zomato, href: 'https://www.zomato.com/hyderabad/hotel-nayaab-since-1986-charminar' },
    { name: 'Swiggy', img: swiggy, href: 'https://www.swiggy.com/city/hyderabad/hotel-nayaab-charminar-rest99710' },
]

export default function OrderHome() {
    return (
        <section id="order" className="px-4 pt-10 pb-20">
            <div className="mx-auto mb-16 max-w-6xl border-t-2 border-dashed border-ink/30" />

            <div className="relative mx-auto max-w-6xl text-center">
                <img src={murg} alt="" className="hidden lg:block absolute left-0 top-6 w-36 aspect-square rounded-2xl border-2 border-white object-cover shadow-lg -rotate-6" />
                <div className="hidden lg:block absolute right-0 top-6 w-36 rotate-6">
                    <img src={apricot} alt="" className="aspect-square w-full rounded-2xl border-2 border-white object-cover shadow-lg" />
                    <img src={heart} alt="" className="absolute -bottom-5 -left-6 w-14" />
                </div>

                <img src={logo} alt="Nayaab Hotel" className="mx-auto h-10" />
                <h2 className="section-title mx-auto mt-4 max-w-2xl">Elevating Your Experience with Our Products and Services</h2>
                <p className="section-text max-w-xl">Fresh ingredients, mouth-watering, and a passion for good food delivering at your door or ready for pick-up</p>

                <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    {partners.map(p => (
                        <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`Order on ${p.name}`}
                            className="grid h-16 w-60 place-items-center rounded-full border border-ink bg-white shadow-[0_4px_0_var(--color-ink)] transition-all hover:translate-y-0.5 hover:shadow-[0_2px_0_var(--color-ink)]">
                            <img src={p.img} alt={p.name} className="h-8 object-contain" />
                        </a>
                    ))}
                </div>
            </div>
        </section>
    )
}
