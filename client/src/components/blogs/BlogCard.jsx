export default function BlogCard({ data }) {
    return (
        <div className="flex justify-center items-center flex-row gap-9 pt-6 max-[1169px]:overflow-scroll max-[1169px]:justify-start custom-scrollbar">
            {data.map((item, index) => (
                <div key={index} className="bg-[#1d1d1d] text-white p-4 max-w-80 box-content rounded-md">
                    <div className="h-60 w-80">
                        <img src={item.img} className="h-full w-full object-cover rounded-md" />
                    </div>
                    <div className="pt-2 text-[0.85rem] text-gray-300 px-1 pb-4">{item.date}</div>
                    <h3 className="text-[1.5rem] font-semibold min-h-35 max-h-37 px-1.5 font-4 max-[500px]:text-[1.35rem]">{item.head}</h3>
                    <div className="text-[0.85rem] decoration-current text-[#ff505f] underline">Read More</div>
                </div>
            ))}
        </div>
    )
}