import star from '../../assets/5star.png'
import AccountCircleIcon from '@mui/icons-material/AccountCircle'

const colors = ['bg-[#ffe9cc]', 'bg-[#fbc9da]', 'bg-[#fee0ca]', 'bg-[#ead6ff]']

export default function ReviewCard({ data }) {
  // Render the list twice so the marquee loops seamlessly
  const doubled = [...data, ...data]

  return (
    <div className="mt-10 overflow-hidden pb-3">
      <div className="flex w-max gap-5 pr-5 animate-marquee">
        {doubled.map((item, i) => (
          <article
            key={i}
            className={`flex h-72 w-72 flex-col rounded-3xl p-6 transition-shadow hover:shadow-[0_8px_0_#7a3410] sm:h-80 sm:w-88 ${colors[i % colors.length]}`}
          >
            <img src={star} alt="5 stars" className="h-4 w-fit" />
            <h3 className="mt-5 font-display text-xl font-medium sm:text-2xl">{item.head}</h3>
            <p className="mt-2 text-sm text-ink/80 sm:text-base">{item.bio}</p>
            <div className="mt-auto flex items-center gap-2">
              <AccountCircleIcon sx={{ fontSize: '2.5rem' }} />
              <div className="leading-tight">
                <div className="text-sm font-semibold">{item.name}</div>
                <div className="text-xs text-ink/70">{item.handle}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
