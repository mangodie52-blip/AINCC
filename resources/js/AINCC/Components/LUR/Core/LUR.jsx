import {
    useEffect,
    useRef
} from "react";


import {
    LURProvider
} from "./LURContext";


import LURRuntime
from "./LURRuntime";



/*
|--------------------------------------------------------------------------
|
| LUR ROOT SYSTEM
|
| Single Instance Controller
|
| Prevent duplicate orb spawning
|
|--------------------------------------------------------------------------
*/


export default function LUR(){


    const mounted = useRef(false);



    useEffect(()=>{


        if(mounted.current){

            return;

        }


        mounted.current = true;



        console.log(
            "%c[LUR] Root Initialized",
            "color:#22d3ee;font-size:14px"
        );



        return ()=>{


            mounted.current = false;


        };


    },[]);



    return (

        <LURProvider>


            <LURRuntime />


        </LURProvider>

    );


}