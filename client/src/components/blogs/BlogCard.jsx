export default function BlogCard({ data }) {
    return (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.map(item => (
                <article key={item.head} className="group flex flex-col overflow-hidden rounded-2xl border border-ink/70 bg-white">
                    <div className="aspect-[4/3] overflow-hidden border-b border-ink/70">
                        <img src={item.img} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                        <time className="text-xs text-ink/60">{item.date}</time>
                        <h3 className="mt-2 mb-4 font-display text-xl font-medium leading-snug">{item.head}</h3>
                        <a href="#" className="mt-auto text-sm font-semibold text-brand underline underline-offset-4">Read More</a>
                    </div>
                </article>
            ))}
        </div>
    )
}
