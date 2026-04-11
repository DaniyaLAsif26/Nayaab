import { useState, useEffect, useRef } from 'react'
import OrangeBtn from '../btn/OrangeBtn.jsx'
import thumbnail from '../../assets/hero-1.jpg' // 👈 replace with your image

const heroBtn = {
    name: "See Location", link: '', pin: true
}

export default function HeroSection() {
    const [isPlaying, setIsPlaying] = useState(false)
    const [key, setKey] = useState(0)
    const iframeRef = useRef(null)
    const timerRef = useRef(null)

    const sendCommand = (command) => {
        iframeRef.current?.contentWindow?.postMessage(
            JSON.stringify({ event: 'command', func: command, args: [] }),
            '*'
        )
    }

    const handleToggle = () => {
        if (isPlaying) {
            sendCommand('pauseVideo')
            clearTimeout(timerRef.current)
        } else {
            sendCommand('playVideo')
            timerRef.current = setTimeout(() => {
                setKey(prev => prev + 1)
            }, 40000)
        }
        setIsPlaying(prev => !prev)
    }

    useEffect(() => {
        return () => clearTimeout(timerRef.current)
    }, [])

    useEffect(() => {
        if (key > 0) {
            setTimeout(() => sendCommand('playVideo'), 1000)
            timerRef.current = setTimeout(() => {
                setKey(prev => prev + 1)
            }, 40000)
        }
    }, [key])

    return (
        <div className="flex justify-center items-center px-2 pt-23 flex-col pb-15">
            <h1 className="font-2 font-bold text-[3.25rem] max-w-[50%] text-center leading-[1.05] max-[785px]:max-w-[70%] max-[570px]:max-w-[90%] max-[700px]:text-[3rem] max-[500px]:text-[2.69rem]">
                Savor the taste of Perfection
            </h1>
            <p className="font-semibold text-[1.15rem] pt-3 text-center px-4 font-3 pb-7 -translate-y-1.5 max-[700px]:text-[1.05rem] max-[500px]:text-[1rem]">
                with specially curated menus for breakfast, lunch & dinner.
            </p>
            {/* <div className="mt-3 mb-7">
                <OrangeBtn data={heroBtn} />
            </div> */}

            <div className="h-full w-full pt-6 pb-11 flex flex-col justify-start items-center mb-100 max-[860px]:mb-85 max-[560px]:mb-59 relative">
                <div className="absolute top-0 h-117 w-[80%] m-auto z-20 flex justify-center items-center max-[860px]:h-100 max-[560px]:h-80">

                    <div className="h-full w-full relative bg-black z-20 flex justify-center items-center overflow-hidden rounded-4xl">

                        <iframe
                            key={key}
                            ref={iframeRef}
                            width="100%"
                            height="100%"
                            src="https://www.youtube.com/embed/dGO6I-c0pZ8?si=S6oaZ06vIgUlW-7U&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&mute=1&start=0&end=40&enablejsapi=1"
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                        />

                        {/* Custom thumbnail — hides once playing */}
                        <div
                            className="absolute inset-0 w-full h-full transition-opacity duration-700"
                            style={{ opacity: isPlaying ? 0 : 1, pointerEvents: isPlaying ? 'none' : 'auto' }}
                        >
                            <img
                                src={thumbnail}
                                alt="video preview"
                                className="w-full h-full object-cover"
                            />
                            {/* dark overlay on thumbnail */}
                            <div className="absolute inset-0 bg-black/30" />
                        </div>

                    </div>

                    {/* Play/Pause Button */}
                    <div
                        onClick={handleToggle}
                        className="absolute -bottom-1.5 -left-3 z-30 h-23 w-23 rounded-full cursor-pointer group bg-[#fff5df] max-[850px]:h-19 max-[850px]:w-19 max-[550px]:h-15 max-[550px]:w-15"
                    >
                        <svg
                            viewBox="0 0 100 100"
                            className="w-full h-full absolute inset-0"
                            style={{ animation: 'spinSlow 8s linear infinite' }}
                        >
                            <defs>
                                <path id="circle" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                            </defs>
                            <text fill="#1a1a1a" fontSize="10.5" letterSpacing="3">
                                <textPath href="#circle">
                                    {isPlaying ? 'NOW PLAYING • NOW PLAYING •' : 'WATCH THE FILM • WATCH THE FILM •'}
                                </textPath>
                            </text>
                        </svg>

                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-9 h-9 rounded-full bg-[#1a1a1a] flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300">
                                {isPlaying ? (
                                    <svg className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                                        <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                                    </svg>
                                ) : (
                                    <svg className="w-4 h-4 fill-white ml-0.5" viewBox="0 0 24 24">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            <style>{`
                @keyframes spinSlow {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    )
}