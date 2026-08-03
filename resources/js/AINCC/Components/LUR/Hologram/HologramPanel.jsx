import {
    useEffect,
    useState
} from "react";


import {
    useLUR
} from "../Core/LURContext";


export default function HologramPanel({

    activeModule,

    onModuleSelect

}) {



    const {

        remember

    } = useLUR();




    const [

        phase,

        setPhase

    ] = useState(0);




    const [

        visible,

        setVisible

    ] = useState(false);







    useEffect(() => {



        let timer1;
        let timer2;
        let timer3;





        if (activeModule) {



            setVisible(false);



            /*
            ==================================
            AI SIGNAL
            ==================================
            */


            setPhase(1);





            timer1 = setTimeout(() => {


                setPhase(2);



            }, 150);







            timer2 = setTimeout(() => {


                setPhase(3);



            }, 350);







            timer3 = setTimeout(() => {



                setVisible(true);



                /*
                MEMORY EVENT
                */

                remember?.({

                    action:
                        "HOLOGRAM_DEPLOYED",


                    source:
                        "LUR",


                    module:
                        activeModule


                });



            }, 500);





        }



        else {



            setVisible(false);


            setPhase(0);



        }






        return () => {


            clearTimeout(timer1);

            clearTimeout(timer2);

            clearTimeout(timer3);


        };



    }, [

        activeModule

    ]);









    const handleModuleSelect = (module) => {



        /*
        SAVE USER BEHAVIOR
        */


        remember?.({

            module,


            action:
                "OPEN_HOLOGRAM_MODULE",


            source:
                "HologramPanel"


        });




        onModuleSelect?.(
            module
        );



    };









    return (



        <div

    className="
        absolute

        left-1/2
        top-1/2

        -translate-x-1/2
        -translate-y-1/2

        z-50

        flex

        items-center
        justify-center

        w-[700px]
        h-[420px]

        pointer-events-none
    "

>






            {/* ==================================
                HOLOGRAM BOOT SEQUENCE
            ================================== */}



            {

                !visible && phase > 0 && (


                    <div

                        className="
                            absolute
                            text-cyan-300
                            tracking-[0.35em]
                            text-sm
                            animate-pulse
                        "

                    >


                        {

                            phase === 1 &&

                            "AINCC SIGNAL DETECTED..."

                        }



                        {

                            phase === 2 &&

                            "CONSTRUCTING HOLOGRAM..."

                        }



                        {

                            phase === 3 &&

                            "SYSTEM ONLINE..."

                        }



                    </div>


                )

            }









            {/* ==================================
                HOLOGRAM PANEL
            ================================== */}



            {

                visible && (


                    <div


                        className="
                            relative
                            w-[700px]
                            h-[420px]
                            rounded-2xl
                            border
                            border-cyan-400/30
                            bg-slate-950/40
                            backdrop-blur-xl
                            shadow-2xl
                            pointer-events-auto
                            animate-[holoIn_0.45s_ease-out]
                        "


                    >







                        {/* SCAN LINE */}



                        <div


                            className="
                                absolute
                                inset-0
                                overflow-hidden
                                pointer-events-none
                            "


                        >



                            <div


                                className="
                                    absolute
                                    h-[2px]
                                    w-full
                                    bg-cyan-300/50
                                    animate-[scan_2s_linear_infinite]
                                "


                            />



                        </div>









                        {/* HEADER */}



                        <div


                            className="
                                p-6
                                text-cyan-300
                                tracking-[0.3em]
                                text-sm
                            "


                        >


                            AINCC HOLOGRAM CONTROL



                        </div>









                        {/* MODULE AREA */}



                        <div


                            className="
                                grid
                                grid-cols-2
                                gap-4
                                p-6
                            "


                        >



                            {[

                                "SYSTEM",

                                "FACTORY",

                                "NETWORK",

                                "ACTIVITY"


                            ].map((module, index) => (




                                <button



                                    key={module}



                                    onClick={() =>


                                        handleModuleSelect(
                                            module
                                        )


                                    }



                                    className="
                                        h-24
                                        rounded-xl
                                        border
                                        border-cyan-400/20
                                        text-cyan-200
                                        hover:bg-cyan-400/10
                                        transition
                                        animate-[holoIn_0.35s_ease-out]
                                    "




                                    style={{


                                        animationDelay:

                                            `${index * 80}ms`


                                    }}



                                >


                                    {module}



                                </button>



                            ))}




                        </div>







                    </div>



                )


            }






        </div>


    );


}