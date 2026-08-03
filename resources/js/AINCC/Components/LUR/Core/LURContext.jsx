import {
    createContext,
    useContext,
    useRef,
    useState
} from "react";


import LURMemory
from "../Memory/LURMemory";





export const LURContext =
    createContext(null);









export function LURProvider({ children }) {



    const projectionTimer =
        useRef(null);






    /*
    |--------------------------------------------------------------------------
    |
    | CORE STATE
    |
    |--------------------------------------------------------------------------
    */


    const [lurState, setLurState] =
        useState("idle");



    const [presence, setPresence] =
        useState({

            detected:false,

            distance:null

        });




    const [energy, setEnergy] =
        useState(0);




    const [projectionPhase, setProjectionPhase] =
        useState("idle");




    const [interaction, setInteraction] =
        useState({

            holding:false,

            progress:0

        });











    /*
    |--------------------------------------------------------------------------
    |
    | HOLOGRAM STATE
    |
    |--------------------------------------------------------------------------
    */


    const [hologramVisible, setHologramVisible] =
        useState(false);



    const [activeModule, setActiveModule] =
        useState(null);











    /*
    |--------------------------------------------------------------------------
    |
    | MEMORY
    |
    |--------------------------------------------------------------------------
    */


    const remember = (data)=>{


        try {


            return LURMemory.remember(data);


        }

        catch(error){


            console.warn(

                "LUR Memory Error",

                error

            );


        }


    };





    const recall = ()=>{


        return LURMemory.recall();


    };





    const searchMemory = (key)=>{


        return LURMemory.search(key);


    };









    /*
    |--------------------------------------------------------------------------
    |
    | LUR ACTION
    |
    |--------------------------------------------------------------------------
    */





    const awaken = ()=>{


        setLurState(
            "awakening"
        );


        setEnergy(25);


    };









    const charge = (value=50)=>{


        setLurState(
            "charging"
        );


        setEnergy(value);


    };









    const startProjection = ()=>{


        setLurState(
            "projection"
        );


        setProjectionPhase(
            "starting"
        );


        setEnergy(100);





        if(projectionTimer.current){


            clearTimeout(
                projectionTimer.current
            );


        }







        projectionTimer.current = setTimeout(()=>{



            setProjectionPhase(
                "deployed"
            );



            setHologramVisible(
                true
            );



            setActiveModule(
                "SYSTEM"
            );




            remember({

                action:
                "LUR_HOLOGRAM_DEPLOYED",


                time:
                new Date()
                .toISOString()

            });



        },800);



    };









    const deploy = ()=>{


        setLurState(
            "active"
        );



        setProjectionPhase(
            "deployed"
        );



        setEnergy(100);



        setHologramVisible(
            true
        );



        setActiveModule(
            "SYSTEM"
        );



    };









    const standby = ()=>{



        if(projectionTimer.current){


            clearTimeout(
                projectionTimer.current
            );


        }






        setLurState(
            "idle"
        );



        setProjectionPhase(
            "idle"
        );



        setEnergy(0);




        setHologramVisible(
            false
        );



        setActiveModule(
            null
        );



        setInteraction({

            holding:false,

            progress:0

        });



    };














    return (


        <LURContext.Provider


            value={{



                /*
                |
                | CORE
                |
                */


                lurState,

                setLurState,



                presence,

                setPresence,



                energy,

                setEnergy,



                projectionPhase,

                setProjectionPhase,



                interaction,

                setInteraction,






                /*
                |
                | HOLOGRAM
                |
                */


                hologramVisible,

                setHologramVisible,



                activeModule,

                setActiveModule,






                /*
                |
                | MEMORY
                |
                */


                remember,

                recall,

                searchMemory,






                /*
                |
                | ACTION
                |
                */


                awaken,

                charge,

                startProjection,

                deploy,

                standby



            }}



        >


            {children}


        </LURContext.Provider>


    );


}









export function useLUR(){


    return useContext(
        LURContext
    );


}