import {
    useEffect,
    useRef
} from "react";


export default function LURCoreRing({

    size = 320,

    active = true,

    intensity = 1

}) {


    const ringRef = useRef(null);


    useEffect(() => {


        const ring = ringRef.current;


        if (!ring) return;


        let frame;


        let rotation = 0;


        const animate = () => {


            rotation += active ? 0.4 : 0.1;


            ring.style.transform =
                `rotate(${rotation}deg)`;


            frame =
                requestAnimationFrame(animate);


        };


        animate();


        return () =>
            cancelAnimationFrame(frame);


    }, [active]);



    return (

        <div

            className="
                absolute
                flex
                items-center
                justify-center
            "

            style={{

                width: size,

                height: size,

            }}

        >


            {/* Outer Energy Ring */}

            <div

                ref={ringRef}

                className="
                    absolute
                    rounded-full
                    border
                    border-cyan-400/40
                    shadow-[0_0_40px_rgba(34,211,238,0.35)]
                "

                style={{

                    width: size,

                    height: size,

                }}

            >


                <div

                    className="
                        absolute
                        inset-0
                        rounded-full
                        border
                        border-cyan-300/20
                    "

                />


            </div>



            {/* Inner Pulse */}

            <div

                className={`
                    rounded-full
                    bg-cyan-400/10
                    border
                    border-cyan-300/50
                    shadow-[0_0_${30 * intensity}px_rgba(34,211,238,0.8)]
                    animate-pulse
                `}

                style={{

                    width: size * 0.55,

                    height: size * 0.55

                }}

            />



            {/* Core Light */}

            <div

                className="
                    absolute
                    rounded-full
                    bg-cyan-200
                    shadow-[0_0_50px_rgba(165,243,252,1)]
                    animate-pulse
                "

                style={{

                    width: size * 0.12,

                    height: size * 0.12

                }}

            />


        </div>

    );


}