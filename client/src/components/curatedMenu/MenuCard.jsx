export default function MenuCard({ data }) {

    const colors =[
        'bg-[#fff3ec]',
        'bg-[#f5ebfe]',
        'bg-[#e5fffd]',
    ]
    const textColors =[
        'text-[#594d41]' ,
        'text-[#341e57]' ,
        'text-[#447975]' 
    ]

    return (

        <div className="flex flex-row pt-7 h-full w-full justify-center gap-8 px-15 mb-18 max-[700px]:flex-col max-[700px]:items-center [460px]:px-4">
            {data.map((item, index) =>
                <div className={`min-h-130 w-105 rounded-4xl border-2 pb-2 ${colors[index % colors.length]} max-[460px]:w-90 max-[390px]:w-69`} key={index}>
                    <div className="flex justify-start items-start h-84 ">
                        <img src={item.img} className="h-full w-full object-cover rounded-t-4xl border-b-2" />
                    </div>
                    <div className={`${textColors[index % textColors.length]}`}>
                    <h3 className="font-semibold text-center pt-2 pb-1 text-[1.69rem] font-1">{item.dish}</h3>
                    <p className="px-4 font-medium font-4">{item.bio}</p>
                    </div>
                </div>
            )}
        </div>
    )
}