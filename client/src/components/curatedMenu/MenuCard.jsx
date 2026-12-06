import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

// Card tint and button colour (with its darker shadow), cycled per card
const themes = [
    { card: 'bg-[#fff1e6]', btn: 'bg-brand' },
    { card: 'bg-[#f4eaff]', btn: 'bg-[#6a1bb0] [--btn-shadow:#3f0d6b]' },
    { card: 'bg-[#e3fcfb]', btn: 'bg-[#0ea5a4] [--btn-shadow:#0b5f5e]' },
]

export default function MenuCard({ data }) {
    return (
        <div className="mx-auto mt-10 grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map((item, i) => {
                const theme = themes[i % themes.length]
                return (
                    <article key={item.dish} className={`flex flex-col overflow-hidden rounded-2xl border border-ink/70 ${theme.card}`}>
                        <img src={item.img} alt={item.dish} className="aspect-[4/3] w-full object-cover border-b border-ink/70" />
                        <div className="flex-1 px-5 pt-4 pb-5">
                            <h3 className="font-display text-xl font-medium">{item.dish}</h3>
                            <p className="mt-2 text-sm text-ink/80">{item.bio}</p>
                        </div>
                        <div className="border-t border-ink/70 p-4 pb-5">
                            <a href="#order" className={`btn w-full ${theme.btn}`}>
                                Order Now <ArrowForwardIcon sx={{ fontSize: 18 }} />
                            </a>
                        </div>
                    </article>
                )
            })}
        </div>
    )
}
