import {
    useEffect,
    useRef
} from "react";


import {
    useLUR
} from "./LURContext";


import LURBrain
from "../Brain/LURBrain";


import LURCore
from "../Entity/LURCore";


import LUREntity
from "../Entity/LUREntity";


import ProjectionBeam
from "../Projection/ProjectionBeam";


import HologramPanel
from "../Hologram/HologramPanel";


import LURVoiceEvent
from "../Voice/LURVoiceEvent";





/*
|--------------------------------------------------------------------------
|
|   LUR RUNTIME
|
|   Brain
|   Entity
|   Core
|   Voice
|   Projection
|   Hologram
|
|--------------------------------------------------------------------------
*/



export default function LURRuntime(){



    const voiceEvent =
        useRef(null);



    const projectionSpoken =
        useRef(false);






    const {

        projectionPhase,

        interaction,


        // optional fallback
        hologramVisible = false,

        activeModule = null,


        setActiveModule = ()=>{},


        setHologramVisible = ()=>{}


    } = useLUR();









    /*
    |--------------------------------------------------------------------------
    |
    | VOICE INITIALIZE
    |
    |--------------------------------------------------------------------------
    */


    useEffect(()=>{


        try {


            voiceEvent.current =
                new LURVoiceEvent();



            console.log(

                "%c🔥 LUR VOICE CONNECTED",

                "color:#22d3ee"

            );


        }

        catch(error){


            console.error(

                "LUR Voice Error:",

                error

            );


        }





        return ()=>{


            voiceEvent.current =
                null;


        };



    },[]);









    /*
    |--------------------------------------------------------------------------
    |
    | CHARGE 100% / PROJECTION READY
    |
    |--------------------------------------------------------------------------
    */


    useEffect(()=>{


        const ready =


            projectionPhase !== "idle"

            ||

            interaction?.progress >= 100;







        if(

            ready

            &&

            !projectionSpoken.current

        ){


            projectionSpoken.current = true;




            /*
            |
            | OPEN HOLOGRAM
            |
            */


            setHologramVisible(true);



            if(!activeModule){


                setActiveModule(
                    "SYSTEM"
                );


            }







            /*
            |
            | VOICE
            |
            */


            voiceEvent.current?.speakOnce(

                "projection_ready",

                "LUR projection online"

            );



        }







        if(!ready){


            projectionSpoken.current = false;


            setHologramVisible(false);


        }




    },[

        projectionPhase,

        interaction

    ]);









    return (


        <div


            className="
                relative
                w-full
                h-screen
                overflow-hidden
                flex
                items-center
                justify-center
            "


        >







            {/* THINKING ENGINE */}

            <LURBrain />








            {/* USER SENSOR */}

            <LUREntity />









            {/* CORE */}

            <LURCore />









            {/* PROJECTION */}

            {

                projectionPhase !== "idle"

                &&

                (

                    <ProjectionBeam />

                )

            }









            {/* HOLOGRAM */}

            {

                hologramVisible

                &&

                (

                    <HologramPanel


                        activeModule={activeModule}



                        onModuleSelect={(module)=>{


                            setActiveModule(
                                module
                            );


                        }}


                    />

                )

            }





        </div>


    );


}