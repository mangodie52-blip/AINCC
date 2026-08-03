import {
    useContext
} from "react";


import LURCoreRing
from "./LURCoreRing";


import {
    LURContext
} from "../Core/LURContext";



export default function LURCore() {


    const {


        lurState = "idle",

        energy = 0,

        interaction = {

            holding:false,

            progress:0

        }



    } = useContext(LURContext);





    const active =

        lurState !== "idle"

        ||

        interaction.holding;







    const charge =

        interaction.progress || energy;







    const intensity =


        lurState === "projection"

            ? 2.5


        :

        interaction.holding

            ? 1 + (charge / 100)

            
        :

        1;







    const orbScale =


        interaction.holding

            ? 1 + (charge / 500)

            :

            1;








    return (


        <div


            className="
                absolute

                left-1/2
                top-1/2

                -translate-x-1/2
                -translate-y-1/2


                w-[340px]
                h-[340px]


                flex
                items-center
                justify-center


                select-none

                z-20
            "


        >






            {/* ENERGY RING */}


            <div


                className="
                    absolute
                    inset-0

                    flex
                    items-center
                    justify-center
                "


            >


                <LURCoreRing


                    size={340}

                    active={active}

                    intensity={intensity}


                />


            </div>









            {/* CHARGE GLOW */}


            <div


                className="

                    absolute

                    rounded-full

                    bg-cyan-400/20

                    blur-3xl

                    transition-all

                    duration-300

                "



                style={{


                    width:`${180 + charge}px`,


                    height:`${180 + charge}px`



                }}


            />









            {/* MAIN ORB */}


            <div


                className="

                    relative


                    rounded-full


                    flex

                    items-center

                    justify-center


                    border

                    border-cyan-300/40


                    bg-slate-950/90


                    shadow-[0_0_80px_rgba(34,211,238,0.45)]


                    transition-all

                    duration-300

                "



                style={{


                    width:150,

                    height:150,


                    transform:`scale(${orbScale})`


                }}



            >







                {/* INNER ENERGY */}


                <div


                    className="

                        absolute


                        rounded-full


                        bg-cyan-300/20


                        blur-xl


                        animate-pulse

                    "


                    style={{


                        width:

                        `${90 + charge}px`,


                        height:

                        `${90 + charge}px`


                    }}


                />









                {/* CORE LIGHT */}


                <div


                    className="

                        rounded-full


                        bg-cyan-200


                        shadow-[0_0_50px_rgba(165,243,252,1)]


                        animate-pulse

                    "


                    style={{


                        width:

                        `${34 + charge / 10}px`,


                        height:

                        `${34 + charge / 10}px`


                    }}


                />



            </div>









            {/* STATUS */}


            <div


                className="

                    absolute


                    left-1/2

                    bottom-[-45px]


                    -translate-x-1/2


                    whitespace-nowrap


                    text-xs


                    tracking-[0.45em]


                    text-cyan-300/70

                "


            >


                {


                    interaction.holding


                    ?


                    `CHARGING ${Math.round(charge)}%`


                    :


                    active


                    ?


                    `LUR ${lurState.toUpperCase()}`


                    :


                    "LUR STANDBY"



                }


            </div>





        </div>


    );


}