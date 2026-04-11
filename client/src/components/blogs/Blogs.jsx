import BlogCard from "./BlogCard"
import bheja from '../../assets/bheja-fry.jpg'
import khichdi from '../../assets/khichdi.jpg'
import paya from '../../assets/malai-paya.jpg'

export default function () {

    const blogs = [
        { img: bheja, date: 'October 20, 2025', head: 'Inside Nayaab Hotel: A Taste of Authentic Hyderabadi Cuisine' },
        { img: khichdi, date: 'October 20, 2025', head: 'Exploring Nayaab Hotel – Hyderabad’s Hidden Food Gem' },
        { img: paya, date: 'October 20, 2025', head: 'The Legacy of Nayaab Hotel: Tradition Served Fresh' }
    ]

    return (
        <div className="bg-black px-26 py-12 mt-4 max-[1330px]:px-13 max-[526px]:px-10 max-[470px]:pb-9">
            <div className="flex justify-between items-center">
                <h1 className="text-white font-bold text-[2.7rem] font-2 max-[700px]:text-[2.5rem] max-[500px]:text-[2.25rem]">Latest Blogs</h1>
                <button class="bg-red-950 text-red-400 border border-red-400 border-b-4 font-medium overflow-hidden relative px-4 py-2 rounded-md hover:brightness-150 hover:border-t-4 hover:border-b active:opacity-75 outline-none duration-300 group max-[470px]:hidden">
                    <span class="bg-red-400 shadow-red-400 absolute -top-[150%] left-0 inline-flex w-80 h-1.25 rounded-md opacity-50 group-hover:top-[150%] duration-500 shadow-[0_0_10px_10px_rgba(0,0,0,0.3)]"></span>
                    All Blogs
                </button>
            </div>

            <BlogCard data={blogs} />
            <div className="hidden justify-center items-center pt-9 max-[470px]:flex">
            <button class="bg-red-950 text-red-400 border border-red-400 border-b-4 font-medium overflow-hidden relative px-4 py-2 rounded-md hover:brightness-150 hover:border-t-4 hover:border-b active:opacity-75 outline-none duration-300 group ">
                    <span class="bg-red-400 shadow-red-400 absolute -top-[150%] left-0 inline-flex w-80 h-1.25 rounded-md opacity-50 group-hover:top-[150%] duration-500 shadow-[0_0_10px_10px_rgba(0,0,0,0.3)]"></span>
                    All Blogs
                </button>
            </div>
        </div>
    )
}