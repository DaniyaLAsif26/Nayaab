import authentic from '../../assets/authentic.avif'
import UsCard from './UsCard.jsx'
import charminar from '../../assets/charminar.webp'
import local from '../../assets/local.jpg'
import diamond  from '../../assets/diamond.png'
import crown  from '../../assets/crown.png'
import sun  from '../../assets/sun.png'

export default function WhyUs() {

const whyUs =[
    {svg : diamond ,img : authentic , head : "Authentic Hyderabadi Dishes" , bio : "Known for traditional dishes like nihari, paya, kheema, and biryani, prepared using classic recipes passed down over time." , color : "bg-[#eeeeff]" , text : 'text-[#1a19a8]' , bioText : 'text-[#433ea3]'},
    {svg : crown ,img : charminar , head : "Old City Location Experience" , bio : "Located near Charminar, visiting Nayaab gives you a complete Old Hyderabad vibe. The busy streets, historic surroundings, and lively crowd make it more than just a meal." , color : "bg-[#e5fffd]", bioText : 'text-[#47928e]' , text : 'text-[#188f91]', charminar : true},
    {svg : sun ,img : local , head : "Famous Early Morning Breakfast" , bio : "Starting as early as 4–5 AM. Special dishes like khichdi-kheema, paya, and Irani chai attract huge crowds daily. It’s one of the best places to experience Hyderabad’s famous breakfast tradition." , color : "bg-[#fee0ca]" ,  text : 'text-[#54310d]', bioText : 'text-[#59391f]'},
]

    return (
        <div className="flex justify-center items-center flex-col ">
            <h3 className="px-3 text-center font-bold text-[2.7rem] font-2 max-[700px]:text-[2.5rem] max-[500px]:text-[2.25rem]">Why Dine with Us?</h3>
            <p className="font-3 font-medium text-[1.05rem] px-9 text-center max-[700px]:text-[1rem] max-[500px]:text-[0.85rem]">Hotel Nayaab is a famous Old City spot known for authentic Hyderabadi food and its iconic breakfast culture near Charminar.</p>
            <div className="bg-[#ffeef3] w-full flex justify-center items-center flex-col mt-10 py-10 gap-9">
                <UsCard data={whyUs}/>
            </div>
        </div>
    )
}