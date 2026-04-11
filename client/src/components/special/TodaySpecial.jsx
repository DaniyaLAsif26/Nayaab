const ClockIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
        stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" /><polyline points="12 7 12 12 15 15" />
    </svg>
);

const TimeChip = ({ label, time }) => (
    <div className="flex items-center gap-2.5 flex-1 px-3.5 py-3 rounded-2xl border border-red-100 bg-[#fdf5e8]">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#c8191a] shrink-0">
            <ClockIcon />
        </div>
        <div>
            <span className="block text-[0.58rem] font-bold tracking-[0.18em] uppercase text-gray-400">{label}</span>
            <span className="block text-[0.92rem] font-semibold text-[#222] mt-px">{time}</span>
        </div>
    </div>
);

export default function TodaySpecial() {
    return (
        <section
            className="relative overflow-hidden bg-[#fff5df] py-18 pb-12 max-[800px]:px-5 max-[369px]:px-2"
        >
            {/* Header — centered on both */}
            <div className="flex flex-col justify-center items-center mb-8">
                <div className="flex items-center gap-3 mb-3">
                    <span className="block h-px w-8 bg-[#c8191a] opacity-50" />
                    <p className="text-[0.68rem] font-bold tracking-[0.28em] uppercase text-[#c8191a]">Only Today</p>
                    <span className="block h-px w-8 bg-[#c8191a] opacity-50" />
                </div>
                <h2 className="font-[Playfair_Display] font-black leading-none text-[#111] text-5xl max-[800px]:text-4xl">
                    Today's <em className="text-[#c8191a] italic">Special</em>
                </h2>
            </div>

            {/* Body */}
            <div className="max-w-5xl mx-auto">
                <div className="flex flex-row items-center gap-16 max-[800px]:flex-col max-[800px]:gap-8 px-12 max-[440px]:px-4">

                    {/* LEFT: Text */}
                    <div className="flex-1 min-w-0">

                        <h3 className="font-[Playfair_Display] font-bold text-[#2a2a2a] text-2xl mb-3">
                            Hyderabadi Dum Biryani
                        </h3>

                        <p className="text-[0.95rem] text-gray-500 leading-relaxed max-w-md mb-7">
                            Slow-cooked aromatic basmati layered with saffron, caramelised onions &amp; tender
                            mutton — sealed in dum for an unmatched depth of Hyderabadi flavour.
                        </p>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mb-7">
                            {['Mutton', 'Dum Cooked', 'Saffron', 'Serves 1–2'].map(tag => (
                                <span key={tag}
                                    className="text-[0.75rem] font-medium text-[#c8191a] bg-red-50 border border-red-200 rounded-full px-3 py-1">
                                    {tag}
                                </span>
                            ))}
                        </div>

                        {/* Serving hours */}
                        <p className="text-[0.68rem] font-bold tracking-[0.18em] uppercase text-gray-400 mb-2.5">
                            Serving Hours
                        </p>
                        <div className="flex items-center gap-3 mb-8 max-w-xs">
                            <TimeChip label="Starts" time="9:00 AM" />
                            <span className="text-[#c8191a] text-lg opacity-40 shrink-0">→</span>
                            <TimeChip label="Ends" time="5:00 PM" />
                        </div>

                        {/* CTA */}
                        <div className="flex items-center gap-4">
                            <button
                                className="text-white font-semibold text-sm tracking-widest uppercase py-3 px-9 rounded-full border-none cursor-pointer transition-all hover:brightness-90 hover:-translate-y-0.5 max-[500px]:text-[0.85rem]"
                                style={{ background: '#c8191a' }}
                            >
                                Order Now
                            </button>
                        </div>
                    </div>

                    {/* RIGHT: Card — full width on mobile, fixed on desktop */}
                    <div className="w-85 max-[800px]:w-126 max-[600px]:w-full shrink-0">
                        <div className="relative">
                            <div className="absolute -top-5 -right-5 w-72 h-72 rounded-full bg-red-100/40 -z-10 max-[800px]:hidden" />

                            <div className="overflow-hidden bg-white"
                                style={{ borderRadius: 24, boxShadow: '0 16px 56px rgba(0,0,0,.12), 0 2px 8px rgba(200,25,26,.1)' }}>

                                <div className="relative">
                                    <div className="overflow-hidden group" style={{ height: 240 }}>
                                        <img
                                            src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=700&q=80"
                                            alt="Hyderabadi Dum Biryani"
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                    </div>
                                </div>

                                <div className="px-5 py-4">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="font-[Playfair_Display] font-bold text-[#111] text-lg">Dum Biryani</span>
                                        <span className="text-xs font-semibold text-[#c8191a] bg-red-50 rounded-lg px-2.5 py-1">₹349</span>
                                    </div>
                                    <div className="h-px bg-red-100 my-3" />
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                            <span className="text-xs text-gray-400">Serving <strong className="text-[#222]">9 AM – 5 PM</strong></span>
                                        </div>
                                        <span className="text-xs font-semibold text-[#c8191a]">Today only →</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}