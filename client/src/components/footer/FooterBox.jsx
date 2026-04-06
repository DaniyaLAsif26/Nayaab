export default function FooterBox({ data }) {
    return (
        <div className="flex justify-center items-center gap-12 max-[855px]:gap-5 max-[780px]:hidden">
            {data.map((item, index) => (
                <div key={index} className={`bg-[#1d1d1d] text-white flex justify-center items-center flex-col px-26 py-9 flex-1 max-[1350px]:px-21 max-[1210px]:px-15 max-[1000px]:px-9 ${item.link ? "cursor-pointer" : ""}`} onClick={() => item.link && window.open(item.link, "_blank")}>
                    <h5 className="font-semibold text-[1.5rem] font-1">{item.head}</h5>
                    <p className="text-red-500 font-medium pt-1 font-3">{item.bio}</p>
                </div>
            ))}
        </div>
    )
}