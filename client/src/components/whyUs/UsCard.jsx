import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

export default function UsCard({ icon, img, shape, head, bio, card, text }) {
    return (
        <article className={`mx-auto grid w-full max-w-4xl items-center gap-8 rounded-3xl border border-ink/70 p-6 sm:p-10 md:grid-cols-2 md:gap-12 ${card}`}>
            <img src={img} alt={head} className={`mx-auto aspect-square w-full max-w-72 object-cover border border-ink/40 ${shape}`} />
            <div className={`text-center md:text-left ${text}`}>
                <img src={icon} alt="" className="mx-auto h-7 w-8 object-contain opacity-80 md:mx-0" />
                <h3 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">{head}</h3>
                <p className="mt-3 text-sm sm:text-base opacity-90">{bio}</p>
                <a href="#menu" className="btn bg-brand mt-6">
                    View Menu <ArrowForwardIcon sx={{ fontSize: 18 }} />
                </a>
            </div>
        </article>
    )
}
