import UsCard from './UsCard.jsx'
import authentic from '../../assets/authentic.avif'
import charminar from '../../assets/charminar.webp'
import local from '../../assets/local.jpg'
import diamond from '../../assets/diamond.png'
import crown from '../../assets/crown.png'
import sun from '../../assets/sun.png'

const reasons = [
    { icon: diamond, img: authentic, shape: 'rounded-full', head: "Authentic Hyderabadi Dishes", bio: "Known for traditional dishes like nihari, paya, kheema, and biryani, prepared using classic recipes passed down over time.", card: "bg-[#eeeeff]", text: 'text-[#1a19a8]' },
    { icon: crown, img: charminar, shape: 'rounded-3xl -rotate-12', head: "Old City Location Experience", bio: "Located near Charminar, visiting Nayaab gives you a complete Old Hyderabad vibe. The busy streets, historic surroundings, and lively crowd make it more than just a meal.", card: "bg-[#ffe0cc]", text: 'text-[#54310d]' },
    { icon: sun, img: local, shape: 'rounded-3xl rotate-6', head: "Famous Early Morning Breakfast", bio: "Starting as early as 4–5 AM. Special dishes like khichdi-kheema, paya, and Irani chai attract huge crowds daily. It’s one of the best places to experience Hyderabad’s famous breakfast tradition.", card: "bg-[#e5fffd]", text: 'text-[#0f7f80]' },
]

export default function WhyUs() {
    return (
        <section id="about" className="section px-0">
            <div className="px-4">
                <h2 className="section-title">Why Dine with Us?</h2>
                <p className="section-text">Hotel Nayaab is a famous Old City spot known for authentic Hyderabadi food and its iconic breakfast culture near Charminar.</p>
            </div>
            <div className="mx-auto mt-6 flex max-w-7xl flex-col gap-4 bg-[#ffeef3] px-4 py-6 sm:mt-10 sm:gap-6 sm:rounded-[2.5rem] sm:px-6 sm:py-14">
                {reasons.map(item => <UsCard key={item.head} {...item} />)}
            </div>
        </section>
    )
}
