export default function FooterNavigation({ head, links }) {
    return (
        <div>
            <h3 className="font-display text-xl font-semibold">{head}</h3>
            <ul className="mt-5 space-y-3 text-ink/80">
                {links.map(name => (
                    <li key={name}><a href="#" className="hover:text-brand">{name}</a></li>
                ))}
            </ul>
        </div>
    )
}
