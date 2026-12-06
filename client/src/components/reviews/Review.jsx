import ReviewCard from "./ReviewCard"
import heart from '../../assets/heart.png'

const reviews = Array.from({ length: 7 }, () => ({
    head: 'Best Breakfast!!!',
    bio: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam saepe quae inventore nisi reiciendis perferendis?',
    name: 'Daniyal Asif',
    handle: '@daniyalasif',
}))

export default function Reviews() {
    return (
        <section id="reviews" className="py-16">
            <img src={heart} alt="" className="mx-auto h-24 w-24" />
            <h2 className="section-title mt-2 px-4">What Our Guests Say</h2>
            <p className="section-text">Loved for its authentic taste and quick service, Nayaab Hotel continues to win hearts with every visit. Here’s what our customers have to say.</p>
            <ReviewCard data={reviews} />
        </section>
    )
}
