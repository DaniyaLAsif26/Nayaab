import LocationPinIcon from '@mui/icons-material/LocationPin';

export default function OrangeBtn({ data }) {
    return (
        <button className="bg-[#ff6d08] text-1 text-white font-semibold text-[1.1rem] px-5  py-3 rounded-full shadow-[2px_7px_0px_0px_rgba(162,60,3,0.8)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer
        flex justify-center items-center gap-2
        ">
            {data.name}
            {data.pin &&
                <LocationPinIcon />
            }
        </button>
    )
}