export default function FooterNavigation({ head, links }) {
    return (
        <div className="">
            <h3 className="font-semibold text-[1.75rem] mb-6">{head}</h3>
            <ul className="flex flex-col gap-5 text-[1.1rem] font-medium text-gray-300 cursor-pointer">
                {links.map((item, index) =>
                    <>
                        <li key={index}>{item.name}</li>
                    </>
                )}
            </ul>
        </div>
    )
}