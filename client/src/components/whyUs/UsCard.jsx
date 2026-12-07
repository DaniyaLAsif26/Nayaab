import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

export default function UsCard({ icon, img, shape, head, bio, card, text }) {
    return (
        <article className={`mx-auto grid w-full max-w-4xl items-center gap-5 rounded-3xl border border-ink/70 p-5 sm:gap-8 sm:p-10 md:grid-cols-2 md:gap-12 ${card}`}>
            <img src={img} alt={head} className={`mx-auto aspect-square w-full max-w-44 object-cover sm:max-w-60 md:max-w-72 border border-ink/40 ${shape}`} />
            <div className={`text-center md:text-left ${text}`}>
                <img src={icon} alt="" className="mx-auto h-6 w-7 object-contain opacity-80 sm:h-7 sm:w-8 md:mx-0" />
                <h3 className="mt-3 font-display text-2xl font-semibold leading-tight sm:mt-4 sm:text-3xl lg:text-4xl">{head}</h3>
                <p className="mt-2 text-sm opacity-90 sm:mt-3 sm:text-base">{bio}</p>
                <a href="#menu" className="btn bg-brand mt-5 sm:mt-6">
                    View Menu <ArrowForwardIcon sx={{ fontSize: 18 }} />
                </a>
            </div>
        </article>
    )
}
