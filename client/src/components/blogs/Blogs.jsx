import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import BlogCard from "./BlogCard"
import bheja from '../../assets/bheja-fry.jpg'
import khichdi from '../../assets/khichdi.jpg'
import paya from '../../assets/malai-paya.jpg'

const blogs = [
    { img: bheja, date: 'October 20, 2025', head: 'Inside Nayaab Hotel: A Taste of Authentic Hyderabadi Cuisine' },
    { img: khichdi, date: 'October 20, 2025', head: 'Exploring Nayaab Hotel – Hyderabad’s Hidden Food Gem' },
    { img: paya, date: 'October 20, 2025', head: 'The Legacy of Nayaab Hotel: Tradition Served Fresh' },
]

export default function Blogs() {
    return (
        <section id="blogs" className="section">
            <div className="mx-auto max-w-6xl">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="section-title text-left">Latest Blogs</h2>
                    <a href="#" className="btn shrink-0 bg-ink px-4 py-2 text-sm [--btn-shadow:#000] sm:px-6 sm:py-3 sm:text-base">
                        All Blogs <ArrowForwardIcon sx={{ fontSize: 18 }} />
                    </a>
                </div>
                <BlogCard data={blogs} />
            </div>
        </section>
    )
}
