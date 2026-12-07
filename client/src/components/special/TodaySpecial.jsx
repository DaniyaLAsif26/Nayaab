import AccessTimeIcon from '@mui/icons-material/AccessTime'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

const tags = ['Mutton', 'Dum Cooked', 'Saffron', 'Serves 1–2']

const TimeChip = ({ label, time }) => (
    <div className="flex flex-1 items-center gap-2 rounded-2xl border border-ink/15 bg-white px-2.5 py-2.5 sm:gap-2.5 sm:px-3.5 sm:py-3">
        <span className="grid h-7 w-7 shrink-0 place-items-center sm:h-8 sm:w-8 rounded-full bg-brand text-white">
            <AccessTimeIcon sx={{ fontSize: 16 }} />
        </span>
        <div>
            <span className="block text-[0.6rem] font-bold uppercase tracking-[0.18em] text-ink/50">{label}</span>
            <span className="block whitespace-nowrap text-sm font-semibold">{time}</span>
        </div>
    </div>
)

export default function TodaySpecial() {
    return (
        <section className="section">
            <div className="mx-auto max-w-5xl rounded-3xl border border-ink/70 bg-white p-5 sm:rounded-[2rem] sm:p-10 lg:p-14">
                <p className="text-center text-xs font-bold uppercase tracking-[0.28em] text-brand">— Only Today —</p>
                <h2 className="section-title mt-2">Today's <span className="text-brand">Special</span></h2>

                <div className="mt-6 flex flex-col-reverse items-center gap-6 sm:mt-10 md:flex-row md:gap-14">
                    <div className="flex-1">
                        <h3 className="font-display text-xl font-semibold sm:text-2xl">Hyderabadi Dum Biryani</h3>
                        <p className="mt-2 max-w-md text-sm text-ink/70 sm:mt-3 sm:text-base">
                            Slow-cooked aromatic basmati layered with saffron, caramelised onions &amp; tender
                            mutton — sealed in dum for an unmatched depth of Hyderabadi flavour.
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2 sm:mt-6">
                            {tags.map(tag => (
                                <span key={tag} className="rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-medium text-brand-dark">{tag}</span>
                            ))}
                        </div>

                        <p className="mt-5 mb-2 sm:mt-7 text-xs font-bold uppercase tracking-[0.18em] text-ink/50">Serving Hours</p>
                        <div className="flex max-w-sm items-center gap-2 sm:gap-3">
                            <TimeChip label="Starts" time="9:00 AM" />
                            <span className="text-brand">→</span>
                            <TimeChip label="Ends" time="5:00 PM" />
                        </div>

                        <a href="#order" className="btn bg-brand mt-6 w-full sm:mt-8 sm:w-auto">
                            Order Now <ArrowForwardIcon sx={{ fontSize: 18 }} />
                        </a>
                    </div>

                    <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-ink/70 bg-[#fff1e6] md:w-80">
                        <div className="group h-48 overflow-hidden sm:h-60 border-b border-ink/70">
                            <img
                                src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=700&q=80"
                                alt="Hyderabadi Dum Biryani"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                        <div className="px-5 py-4">
                            <div className="flex items-center justify-between">
                                <span className="font-display text-xl font-medium">Dum Biryani</span>
                                <span className="font-display text-lg font-medium">₹349</span>
                            </div>
                            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-ink/20 pt-3 text-xs">
                                <span className="flex items-center gap-2 text-ink/60">
                                    <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                                    Serving <strong className="text-ink">9 AM – 5 PM</strong>
                                </span>
                                <span className="font-semibold text-brand">Today only</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
