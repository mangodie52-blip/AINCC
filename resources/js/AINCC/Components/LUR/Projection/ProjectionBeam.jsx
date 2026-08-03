import {
    useContext
} from "react";


import {
    LURContext
} from "../Core/LURContext";



export default function ProjectionBeam({

    height = 420,

    width = 220

}) {


    const {

        lurState

    } = useContext(LURContext);



    const active =

        lurState === "projection"

        ||

        lurState === "active";




    if(!active){

        return null;

    }



    return (

        <div

            className="
                absolute
                bottom-full
                left-1/2
                -translate-x-1/2
                flex
                justify-center
                items-end
                pointer-events-none
            "

            style={{

                height,

                width

            }}

        >



            {/* Main Beam */}

            <div

                className="
                    absolute
                    bottom-0
                    rounded-full
                    bg-cyan-300/20
                    blur-xl
                    animate-pulse
                "

                style={{

                    height:"100%",

                    width:"55%"

                }}

            />




            {/* Core Light Column */}

            <div

                className="
                    absolute
                    bottom-0
                    rounded-full
                    border
                    border-cyan-300/40
                    shadow-[0_0_60px_rgba(34,211,238,0.8)]
                "

                style={{

                    height:"100%",

                    width:"25%"

                }}

            />





            {/* Scan Lines */}

            <div

                className="
                    absolute
                    inset-0
                    overflow-hidden
                "

            >

                <div

                    className="
                        absolute
                        left-0
                        right-0
                        h-1
                        bg-cyan-200/50
                        animate-bounce
                    "

                    style={{

                        top:"35%"

                    }}

                />


            </div>





            {/* Projection Base */}

            <div

                className="
                    absolute
                    -bottom-5
                    rounded-full
                    border
                    border-cyan-400/40
                    shadow-[0_0_50px_rgba(34,211,238,0.7)]
                "

                style={{

                    width:"100%",

                    height:30

                }}

            />



        </div>

    );

}