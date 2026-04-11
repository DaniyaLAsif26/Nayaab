export default function UsCard({data}){
    return (
        <>
        {data.map((item,index)=>(
            <div key={index} className={`grid grid-cols-[45%_55%] min-w-200 max-w-210 border-2 border-gray-400 rounded-4xl py-6 ${item.color} max-[870px]:min-w-180 max-[870px]:max-w-190 max-[800px]:grid-cols-1 max-[790px]:min-w-80 max-[790px]:max-w-140 max-[600px]:min-w-50 max-[600px]:max-w-106 max-[445px]:min-w-30 max-[445px]:max-w-85 max-[360px]:min-w-1 max-[360px]:max-w-70 overflow-hidden`}>
                    <div className="rounded-full flex justify-center items-center min-h-77">
                        <img src={item.img} alt="" className={` object-cover  ${!item.charminar ? 'rounded-[50%] h-80 w-80 ' : 'h-65 w-70 rounded-3xl rotate-340 max-[860px]:h-65 max-[860px]:w-65 max-[360px]:h-50 max-[360px]:w-50`'} max-[860px]:h-65 max-[860px]:w-65 `} />
                    </div>
                    <div className="flex justify-center items-start flex-col pl-10 max-[900px]:pl-3 max-[900px]:items-center max-[800px]:px-5 max-[800px]:text-center max-[320px]:px-1">
                        <div className="h-7 w-9 ">
                            <img src={item.svg} className="h-full w-full" />
                        </div>
                        <h3 className={`font-bold text-[2.25rem] max-w-[90%] ${item.text} font-4 max-[800px]:max-w-full max-[800px]:text-center max-[700px]:text-[2rem] max-[500px]:text-[1.75rem]`}>{item.head}</h3>
                        <p className={`max-w-[80%] text-[1.05rem] font-medium pt-5 ${item.bioText} font-3 max-[800px]:pt-1 [800px]:text-center max-[500px]:text-[0.95rem]`}>{item.bio}</p>
                    </div>
                </div>
        ))}
        </>
    )
}