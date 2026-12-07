export default function FooterNavigation({ head, links }) {
    return (
        <div>
            <h3 className="font-display text-lg font-semibold sm:text-xl">{head}</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink/80 sm:mt-5 sm:space-y-3 sm:text-base">
                {links.map(name => (
                    <li key={name}><a href="#" className="hover:text-brand">{name}</a></li>
                ))}
            </ul>
        </div>
    )
}
