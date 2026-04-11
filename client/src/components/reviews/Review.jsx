import Reviewcard from "./ReviewCard"
import heart from '../../assets/heart.png'

export default function Reviews() {

const reviews =[
    {head : 'Best BreakFast!!!' , bio: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam saepe quae inventore nisi reiciendis perferendis?'
    },
    {head : 'Best BreakFast!!!' , bio: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam saepe quae inventore nisi reiciendis perferendis?'
    },
    {head : 'Best BreakFast!!!' , bio: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam saepe quae inventore nisi reiciendis perferendis?'
    },
    {head : 'Best BreakFast!!!' , bio: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam saepe quae inventore nisi reiciendis perferendis?'
    },
    {head : 'Best BreakFast!!!' , bio: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam saepe quae inventore nisi reiciendis perferendis?'
    },
    {head : 'Best BreakFast!!!' , bio: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam saepe quae inventore nisi reiciendis perferendis?'
    },
    {head : 'Best BreakFast!!!' , bio: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam saepe quae inventore nisi reiciendis perferendis?'
    }
]

    return (
        <div className="flex flex-col justify-center items-center pt-17">
            <div className="flex flex-col justify-center items-center">
                <div className="h-26 w-26 translate-y-1.5">
                    <img src={heart} alt="" />
                </div>
                <h2 className="text-center text-[2.7rem] font-bold font-2 max-[700px]:text-[2.5rem] max-[500px]:text-[2.25rem]">What Our Guests Say</h2>
                <p className="font-3 max-w-[70%] text-center text-[1.05rem] font-semibold pt-2 pb-4 max-[700px]:text-[1rem] max-[500px]:text-[0.95rem]">Loved for its authentic taste and quick service, Nayaab Hotel continues to win hearts with every visit. Here’s what our customers have to say.</p>
            </div>
            <Reviewcard data={reviews} />
        </div>
    )
}