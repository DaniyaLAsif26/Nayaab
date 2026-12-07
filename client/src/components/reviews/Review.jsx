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
        <section id="reviews" className="section px-0">
            <div className="px-4">
                <img src={heart} alt="" className="mx-auto h-20 w-20 sm:h-24 sm:w-24" />
                <h2 className="section-title mt-2">What Our Guests Say</h2>
                <p className="section-text">Loved for its authentic taste and quick service, Nayaab Hotel continues to win hearts with every visit. Here’s what our customers have to say.</p>
            </div>
            <ReviewCard data={reviews} />
        </section>
    )
}
