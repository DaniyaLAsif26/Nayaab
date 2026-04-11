import star from '../../assets/5star.png'
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

export default function Reviewcard({ data }) {

  const colors = [
    'bg-[#fbc9da]',
    'bg-[#ffecd0]',
    'bg-[#fee0ca]',
    'bg-[#ead6ff]',
  ]

  // Duplicate data so the loop is seamless
  const doubled = [...data, ...data];

  return (
    <div className="pt-7 pb-9 overflow-hidden w-full">
      <div className="flex flex-row gap-4 w-max animate-marquee hover:[animation-play-state:paused]">
        {doubled.map((item, index) => (
          <div
            key={index}
            className={`w-90 p-6 px-8 min-h-80 rounded-4xl flex flex-col max-[500px]:w-80 ${colors[index % colors.length]}`}
          >
            <div className="flex-5">
              <div>
                <img src={star} className='h-6 max-[520px]:h-5' />
              </div>
              <h5 className='text-[1.5rem] mt-4 text-[#56132a] font-semibold font-4 max-[520px]:text-[1.25rem]'>{item.head}</h5>
              <p className='pt-2 text-[1.05rem] text-[#74394d] font-3 max-[520px]:text-[0.95rem]'>{item.bio}</p>
            </div>
            <div className="flex justify-start items-center gap-1">
              <div>
                <AccountCircleIcon sx={{ fontSize: '2.7rem' }} />
              </div>
              <div>
                <div className="text-[1.07rem] font-semibold font-1">Daniyal Asif</div>
                <div className="text-[0.85rem] font-medium font-1">@daniyalasif</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}