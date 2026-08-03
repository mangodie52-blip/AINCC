import { useMemo } from "react";


export default function AIEntity({

    aware = false,

    charging = false,

    charge = 0

}) {



    const particles = useMemo(()=>{


        return Array.from(
            {length:12},
            (_,i)=>i
        );


    },[]);





    let state = "IDLE";



    if(aware)
        state = "AWARE";



    if(charging)
        state = "CHARGING";



    if(charge >= 100)
        state = "ONLINE";






    return (

        <div

            className="
                relative

                h-32

                w-32

                flex

                items-center

                justify-center
            "

        >






            {/* =====================
                OUTER ENERGY FIELD
            ===================== */}


            <div

                className={`
                    absolute

                    inset-0

                    rounded-full

                    blur-3xl

                    transition-all

                    duration-700

                    ${
                        state === "IDLE"
                        &&
                        "bg-cyan-400/20 animate-pulse"
                    }


                    ${
                        state === "AWARE"
                        &&
                        "bg-cyan-400/40 scale-110"
                    }


                    ${
                        state === "CHARGING"
                        &&
                        "bg-cyan-300/70 scale-125 animate-pulse"
                    }


                    ${
                        state === "ONLINE"
                        &&
                        "bg-white/80 scale-150"
                    }

                `}

            />








            {/* =====================
                CORE
            ===================== */}


            <div

                className={`
                    relative

                    rounded-full

                    transition-all

                    duration-500


                    ${
                        state === "IDLE"

                        &&
                        "h-12 w-12 bg-cyan-300/60"

                    }


                    ${
                        state === "AWARE"

                        &&
                        "h-16 w-16 bg-cyan-200"

                    }



                    ${
                        state === "CHARGING"

                        &&
                        "h-20 w-20 bg-cyan-100 animate-ping"

                    }



                    ${
                        state === "ONLINE"

                        &&
                        "h-24 w-24 bg-white"

                    }


                `}

            />







            {/* =====================
                ENERGY PARTICLES
            ===================== */}


            {
                state !== "IDLE"

                &&

                particles.map((p)=>(


                    <span

                        key={p}

                        className="
                            absolute

                            h-1

                            w-1

                            rounded-full

                            bg-cyan-100

                            animate-pulse
                        "

                        style={{

                            transform:
                            `
                            rotate(${p*30}deg)
                            translateY(-60px)
                            `

                        }}

                    />



                ))
            }






            {/* =====================
                STATE LABEL
            ===================== */}



            <div

                className="
                    absolute

                    -bottom-10

                    text-[10px]

                    tracking-[0.5em]

                    uppercase

                    text-cyan-200
                "

            >

                {state}


            </div>





        </div>

    );


}