import { useEffect, useRef, useState } from 'react'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import ThumbUpIcon from '@mui/icons-material/ThumbUp'
import thumbnail from '../../assets/hero-1.jpg'
import biryani from '../../assets/biryani.jpg'
import chicken65 from '../../assets/65.jpg'
import heart from '../../assets/heart.png'

const VIDEO_ID = 'dGO6I-c0pZ8'
const CLIP_MS = 40000 // the embed stops at 40s, so restart it to loop

const ChefHat = () => (
    <svg viewBox="0 0 24 24" className="mx-auto mb-3 h-9 w-9 text-brand sm:h-10 sm:w-10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M7 18v-4.2A4 4 0 1 1 9.5 6.3a4 4 0 0 1 5 0A4 4 0 1 1 17 13.8V18Z" />
        <path d="M7 18h10v2.2a.8.8 0 0 1-.8.8H7.8a.8.8 0 0 1-.8-.8Z" />
    </svg>
)

export default function HeroSection() {
    const [playing, setPlaying] = useState(false)
    const [loop, setLoop] = useState(0)
    const iframeRef = useRef(null)

    // While playing, remount the iframe (autoplaying) every time the clip ends
    useEffect(() => {
        if (!playing) return
        const t = setTimeout(() => setLoop(n => n + 1), CLIP_MS)
        return () => clearTimeout(t)
    }, [playing, loop])

    const toggle = () => {
        iframeRef.current?.contentWindow?.postMessage(
            JSON.stringify({ event: 'command', func: playing ? 'pauseVideo' : 'playVideo', args: [] }), '*'
        )
        setPlaying(p => !p)
    }

    const label = playing ? 'NOW PLAYING • NOW PLAYING • ' : 'WATCH THE FILM • WATCH THE FILM • '

    return (
        <section className="section relative pt-6 sm:pt-12">
            {/* Floating side photos */}
            <div className="hidden lg:block absolute left-0 top-24 w-36 xl:w-44 -rotate-6">
                <img src={biryani} alt="" className="aspect-square w-full rounded-2xl border-2 border-white object-cover shadow-lg" />
                <span className="absolute -bottom-3 -right-3 grid h-11 w-11 place-items-center rounded-full bg-purple-600 text-amber-300 ring-4 ring-cream">
                    <ThumbUpIcon fontSize="small" />
                </span>
            </div>
            <div className="hidden lg:block absolute right-0 top-28 w-36 xl:w-44 rotate-6">
                <img src={chicken65} alt="" className="aspect-square w-full rounded-2xl border-2 border-white object-cover shadow-lg" />
                <img src={heart} alt="" className="absolute -top-6 -left-6 w-14" />
            </div>

            <div className="text-center">
                <ChefHat />
                <h1 className="mx-auto max-w-2xl font-display font-bold text-[2.6rem] leading-[1.05] min-[400px]:text-5xl sm:text-6xl lg:text-7xl">
                    Savor the Taste of Perfection.
                </h1>
                <p className="section-text sm:text-lg">
                    with specially curated menus for breakfast, lunch &amp; dinner.
                </p>
                <a href="#order" className="btn bg-brand mt-6 sm:mt-8">
                    Order Now <ArrowForwardIcon sx={{ fontSize: 18 }} />
                </a>
            </div>

            <div className="relative mx-auto mt-8 aspect-[4/3] max-w-5xl overflow-hidden rounded-2xl sm:mt-12 sm:rounded-3xl border border-ink bg-ink sm:aspect-video">
                <iframe
                    key={loop}
                    ref={iframeRef}
                    className="absolute inset-0 h-full w-full"
                    src={`https://www.youtube.com/embed/${VIDEO_ID}?controls=0&rel=0&modestbranding=1&iv_load_policy=3&mute=1&playsinline=1&end=40&enablejsapi=1${loop ? '&autoplay=1' : ''}`}
                    title="Nayaab Hotel film"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    referrerPolicy="strict-origin-when-cross-origin"
                />

                {/* Custom thumbnail, fades out once playing */}
                <img
                    src={thumbnail}
                    alt="Nayaab Hotel"
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${playing ? 'opacity-0 pointer-events-none' : ''}`}
                />

                <button
                    onClick={toggle}
                    aria-label={playing ? 'Pause video' : 'Play video'}
                    className={`group absolute z-10 h-20 w-20 rounded-full bg-white shadow-lg transition-all duration-500 cursor-pointer sm:h-28 sm:w-28 ${playing ? 'bottom-4 left-4 scale-75 origin-bottom-left' : 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2'}`}
                >
                    <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow">
                        <path id="hero-circle" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0" fill="none" />
                        <text className="fill-ink font-display text-[9.5px] font-semibold">
                            <textPath href="#hero-circle" textLength="220" lengthAdjust="spacing">{label}</textPath>
                        </text>
                    </svg>
                    <span className="absolute inset-0 m-auto grid h-10 w-10 place-items-center rounded-full bg-ink text-white transition-colors group-hover:bg-brand sm:h-11 sm:w-11">
                        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                            <path d={playing ? 'M6 19h4V5H6v14zm8-14v14h4V5h-4z' : 'M8 5v14l11-7z'} />
                        </svg>
                    </span>
                </button>
            </div>
        </section>
    )
}
