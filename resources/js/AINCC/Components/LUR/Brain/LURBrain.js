/*
|--------------------------------------------------------------------------
|
|   LUR BRAIN ENGINE
|
|   Memory memberi pengalaman,
|   Behavior memberi pola,
|   Brain memberi keputusan.
|
|--------------------------------------------------------------------------
*/

import {
    useEffect
} from "react";

import {
    useLUR
} from "../Core/LURContext";

import LURBehaviorEngine
    from "../Behavior/LURBehaviorEngine";



export default function LURBrain() {

    const {

        /*
        | STATE
        */

        lurState,
        presence,
        interaction,
        projectionPhase,

        /*
        | MEMORY
        */

        recall,

        /*
        | ACTION
        */

        awaken,
        charge,
        startProjection,
        deploy

    } = useLUR();



    /*
    |--------------------------------------------------------------------------
    | MEMORY ANALYSIS
    |--------------------------------------------------------------------------
    */

    const analyzeBehavior = () => {

        const memory = recall();

        return LURBehaviorEngine.analyze(memory);

    };



    /*
    |--------------------------------------------------------------------------
    | DECISION LOOP
    |--------------------------------------------------------------------------
    */

    useEffect(() => {

        /*
        ------------------------------
        USER DETECTED
        ------------------------------
        */

        if (

            presence.detected &&
            lurState === "idle"

        ) {

            awaken();

        }



        /*
        ------------------------------
        HOLD CHARGING
        ------------------------------
        */

        if (

            interaction.holding &&

            (

                lurState === "awakening"

                ||

                lurState === "charging"

            )

        ) {


            charge(
                interaction.progress
            );


        }



        /*
        ------------------------------
        START PROJECTION
        ------------------------------
        */

        if (

            interaction.progress >= 100 &&

            lurState !== "projection"

        ) {


            startProjection();


        }



        /*
        ------------------------------
        DEPLOY
        ------------------------------
        */

        if (

            projectionPhase === "ready" &&
            lurState === "projection"

        ) {

            deploy();

        }



        /*
        ------------------------------
        THINKING
        ------------------------------
        */

        const behavior = analyzeBehavior();

        if (behavior?.result) {

            console.log(
                "LUR BEHAVIOR",
                behavior
            );

        }

    }, [

        lurState,
        presence,
        interaction,
        projectionPhase

    ]);



    return null;

}