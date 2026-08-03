import {
    useState,
    useRef
} from "react";


import {
    useLUR
} from "../Core/LURContext";



/*
|--------------------------------------------------------------------------
|
|   LUR ENTITY
|
|   Sensor keberadaan user.
|
|   Detect:
|   - Presence
|   - Hold interaction
|   - Activation signal
|
|--------------------------------------------------------------------------
*/


export default function LUREntity() {


    const {

        setPresence,

        setInteraction


    } = useLUR();



    const holdTimer = useRef(null);

    const progressTimer = useRef(null);
    const entityRef = useRef(null);


    const [

        hover,

        setHover

    ] = useState(false);



    const [

        holding,

        setHolding

    ] = useState(false);



    const [

        progress,

        setProgress

    ] = useState(0);


    const calculateDistance = (event) => {

        if (!entityRef.current) {
            return null;
        }


        const rect =
            entityRef.current.getBoundingClientRect();


        const centerX =
            rect.left + rect.width / 2;


        const centerY =
            rect.top + rect.height / 2;



        const dx =
            event.clientX - centerX;


        const dy =
            event.clientY - centerY;



        const distance =
            Math.sqrt(
                dx * dx +
                dy * dy
            );



        const maxDistance =
            rect.width / 2;



        let value =
            Math.round(
                (distance / maxDistance) * 100
            );



        if (value > 100) {
            value = 100;
        }


        return value;

    };


    /*
    |--------------------------------------------------------------------------
    | ENTER
    |--------------------------------------------------------------------------
    */


    const handleEnter = (event) => {

        setHover(true);


        setPresence({

            detected: true,

            distance:
                calculateDistance(event)

        });

    };





    /*
    |--------------------------------------------------------------------------
    | LEAVE
    |--------------------------------------------------------------------------
    */


    const handleLeave = () => {


        setHover(false);

        setHolding(false);

        setProgress(0);



        clearTimeout(holdTimer.current);

        clearInterval(progressTimer.current);



        setPresence({

            detected: false,

            distance: null

        });



        setInteraction({

            holding: false,

            progress: 0

        });



    };






    /*
    |--------------------------------------------------------------------------
    | HOLD START
    |--------------------------------------------------------------------------
    */


    const handleHoldStart = () => {


        setHolding(true);



        setInteraction({

            holding: true,

            progress: 0

        });





        let value = 0;



        progressTimer.current = setInterval(() => {


            value += 5;



            if (value >= 100) {


                value = 100;


                clearInterval(
                    progressTimer.current
                );


            }



            setProgress(value);



            setInteraction({

                holding: true,

                progress: value

            });



        }, 100);







        holdTimer.current = setTimeout(() => {


            setHolding(false);



            setInteraction({

                holding: false,

                progress: 100

            });



        }, 2000);



    };






    /*
    |--------------------------------------------------------------------------
    | HOLD END
    |--------------------------------------------------------------------------
    */


    const handleHoldEnd = () => {


        clearTimeout(
            holdTimer.current
        );


        clearInterval(
            progressTimer.current
        );



        if (progress < 100) {


            setInteraction({

                holding: false,

                progress: 0

            });


        }



        setHolding(false);


    };






    return (


        <div

            className="
        absolute

        left-1/2
        top-1/2

        -translate-x-1/2
        -translate-y-1/2

        w-[420px]
        h-[420px]

        rounded-full

        flex
        items-center
        justify-center

        cursor-pointer
        select-none

        z-30
    "

            onMouseMove={(event) => {

                if (!hover) {
                    return;
                }


                setPresence({

                    detected: true,

                    distance:
                        calculateDistance(event)

                });


            }}

            onMouseLeave={handleLeave}

            onMouseDown={handleHoldStart}

            onMouseUp={handleHoldEnd}

            onTouchStart={handleHoldStart}

            onTouchEnd={handleHoldEnd}

        >





            {/* GLOW */}


            <div


                className={`

                    absolute

                    rounded-full

                    transition-all

                    duration-700


                    ${hover

                        ?

                        "w-44 h-44 bg-cyan-400/20 blur-3xl"

                        :

                        "w-32 h-32 bg-cyan-400/10 blur-2xl"

                    }

                `}



            />







            {/* ENTITY CORE */}


            <div


                className={`


                    relative


                    rounded-full


                    flex

                    items-center

                    justify-center



                    border

                    border-cyan-300/40



                    bg-slate-900/80



                    transition-all

                    duration-500



                    ${holding

                        ?

                        "w-28 h-28 scale-110"

                        :

                        hover

                            ?

                            "w-24 h-24 scale-105"

                            :

                            "w-20 h-20"

                    }


                `}



            >





                <div


                    className="

                        w-10

                        h-10

                        rounded-full

                        bg-cyan-300

                        shadow-[0_0_40px_cyan]

                        animate-pulse

                    "


                />





            </div>






            {/* HOLD BAR */}


            {

                holding && (


                    <div


                        className="

                            absolute

                            -bottom-10

                            w-32

                            h-1

                            bg-cyan-400/30

                            overflow-hidden

                        "


                    >


                        <div


                            className="

                                h-full

                                bg-cyan-300

                                transition-all

                            "


                            style={{

                                width: `${progress}%`

                            }}


                        />


                    </div>


                )


            }



        </div>


    );


}