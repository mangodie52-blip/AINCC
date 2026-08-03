import { useState, useRef, useEffect } from "react";

import BackgroundLayer from "../../../AINCC/Components/BackgroundLayer";

import AIEntity from "./AIEntity";
import EntityGlow from "./EntityGlow";
import EntityRing from "./EntityRing";
import HologramPanel from "../../../AINCC/Components/LUR/Hologram/HologramPanel";
import ProjectionBeam from "../../../AINCC/Projection/ProjectionBeam";



export default function Entity() {


    /*
    |--------------------------------------------------------------------------
    | AINCC ENTITY
    |--------------------------------------------------------------------------
    |
    | Artificial Intelligence Neats Control Center
    |
    | Entity adalah pusat interaksi AINCC.
    |
    | User mendekati AI.
    | AI membaca presence user.
    | User melakukan hold.
    | Sistem melakukan projection.
    |
    |--------------------------------------------------------------------------
    */


    const [activeModule, setActiveModule] = useState(null);


    const [isAware, setIsAware] = useState(false);


    const [isCharging, setIsCharging] = useState(false);


    const [charge, setCharge] = useState(0);



    const entityRef = useRef(null);


    const chargeTimer = useRef(null);





    /*
    |--------------------------------------------------------------------------
    | HOLD CHARGING
    |--------------------------------------------------------------------------
    */


    const startCharge = () => {


        if (!isAware)
            return;



        if (chargeTimer.current)
            return;



        setIsCharging(true);



        let value = 0;



        chargeTimer.current = setInterval(() => {


            value += 5;



            setCharge(value);



            if (value >= 100) {


                clearInterval(
                    chargeTimer.current
                );


                chargeTimer.current = null;



                setIsCharging(false);



                setActiveModule(
                    "SYSTEM"
                );


            }



        }, 100);



    };







    const stopCharge = () => {


        clearInterval(
            chargeTimer.current
        );


        chargeTimer.current = null;


        setIsCharging(false);


        setCharge(0);


    };







    /*
    |--------------------------------------------------------------------------
    | ENTITY AWARENESS SENSOR
    |--------------------------------------------------------------------------
    */


    const handleMouseMove = (event) => {


        if (!entityRef.current)
            return;



        const rect =
            entityRef.current.getBoundingClientRect();



        const centerX =
            rect.left + rect.width / 2;



        const centerY =
            rect.top + rect.height / 2;



        const distance =
            Math.sqrt(

                Math.pow(
                    event.clientX - centerX,
                    2
                )

                +

                Math.pow(
                    event.clientY - centerY,
                    2
                )

            );



        if (distance < 220) {


            setIsAware(true);


        }
        else {


            setIsAware(false);


            stopCharge();


        }


    };







    /*
    |--------------------------------------------------------------------------
    | CLEAN TIMER
    |--------------------------------------------------------------------------
    */


    useEffect(() => {


        return () => {


            clearInterval(
                chargeTimer.current
            );


        };


    }, []);








    return (


        <main

            className="
                relative

                h-screen

                overflow-hidden
            "


            onMouseMove={handleMouseMove}


        >



            {/* ENVIRONMENT */}

            <BackgroundLayer />






            {/* AI ENTITY AREA */}


            <section

                className="
                    absolute

                    inset-0

                    z-20

                    flex

                    items-center

                    justify-center
                "

            >



                <div


                    ref={entityRef}


                    onMouseDown={startCharge}


                    onMouseUp={stopCharge}


                    onMouseLeave={stopCharge}



                    className="
                        relative

                        cursor-pointer
                    "


                >





                    <ProjectionBeam

                        charge={
                            isAware
                                ? charge
                                : 0
                        }

                    />







                    <EntityGlow

                        aware={isAware}

                        charging={isCharging}

                        charge={charge}

                    />







                    <EntityRing

                        aware={isAware}

                        charge={charge}

                    />







                    <AIEntity

                        aware={isAware}

                        charging={isCharging}

                        charge={charge}

                    />





                </div>



            </section>









            {/* HOLOGRAM PANEL */}


            <HologramPanel

                activeModule={activeModule}

                onModuleSelect={setActiveModule}

            />





        </main>


    );


}