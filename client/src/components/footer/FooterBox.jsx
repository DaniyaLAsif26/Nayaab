export default function FooterBox({ data }) {
    return (
        <div className="flex justify-center items-center gap-12">
            {data.map((item, index) => (
                <div key={index} className="bg-[#1d1d1d] text-white flex justify-center items-center flex-col px-26 py-9 flex-1">
                    <h5 className="font-semibold text-[1.5rem] font-4">{item.head}</h5>
                    <p className="text-red-500 font-medium pt-1">{item.bio}</p>
                </div>
            ))}
        </div>
    )
}