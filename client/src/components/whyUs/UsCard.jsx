export default function UsCard({data}){
    return (
        <>
        {data.map((item,index)=>(
            <div key={index} className={`grid grid-cols-[45%_55%] w-215 border-2 border-gray-400 rounded-4xl py-6 ${item.color}`}>
                    <div className="rounded-full flex justify-center items-center min-h-77">
                        <img src={item.img} alt="" className={` object-cover  ${!item.charminar ? 'rounded-[50%] h-80 w-80 ' : 'h-65 w-70 rounded-3xl rotate-340'}`} />
                    </div>
                    <div className="flex justify-center items-start flex-col pl-10">
                        <div className="h-7 w-9 ">
                            <img src={item.svg} className="h-full w-full" />
                        </div>
                        <h3 className={`font-bold text-[2.25rem] max-w-[90%] ${item.text} font-1`}>{item.head}</h3>
                        <p className={`max-w-[80%] text-[1.05rem] font-medium pt-5 ${item.bioText} font-4`}>{item.bio}</p>
                    </div>
                </div>
        ))}
        </>
    )
}