export default function MenuCard({ data }) {

    const colors = [
        'bg-[#fff3ec]',
        'bg-[#f5ebfe]',
        'bg-[#e5fffd]',
    ]
    const textColors = [
        'text-[#594d41]',
        'text-[#341e57]',
        'text-[#447975]'
    ]

    return (

        <div className="flex flex-row pt-7 h-full w-full justify-center gap-8 px-15 mb-18 max-[1000px]:flex-col max-[1000px]:items-center [460px]:px-4">
            {data.map((item, index) =>
                <div className={`min-h-130 max-[550px]:min-h-120 max-[400px]:min-h-130 w-105 rounded-4xl border-2 pb-2 ${colors[index % colors.length]} max-[550px]:w-95 max-[460px]:w-87 max-[400px]:w-85 max-[385px]:w-69`} key={index}>
                    <div className="flex justify-start items-start h-84 max-[550px]:h-75 ">
                        <img src={item.img} className="h-full w-full object-cover rounded-t-4xl border-b-2" />
                    </div>
                    <div className={`${textColors[index % textColors.length]}`}>
                        <h3 className="font-bold text-center pt-2 pb-1 text-[1.69rem] max-[500px]:text-[1.3rem]  font-3">{item.dish}</h3>
                        <p className="px-4 font-medium font-3 max-[500px]:text-[0.95rem]">{item.bio}</p>
                    </div>
                </div>
            )}
        </div>
    )
}