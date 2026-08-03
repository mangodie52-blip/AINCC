/*
|--------------------------------------------------------------------------
|
|   LUR ADAPTIVE INTERFACE
|
|   "Interface tidak hanya menunggu user,
|    tetapi menyesuaikan diri."
|
|--------------------------------------------------------------------------
*/


import {
    useEffect,
    useState
} from "react";


import {
    useLUR
} from "../Core/LURContext";


import LURBehaviorEngine

from "../Behavior/LURBehaviorEngine";





export default function LURAdaptiveInterface({

    modules = [],

    onPriorityChange


}) {



    const {

        recall


    } = useLUR();




    const [

        priorityModule,

        setPriorityModule

    ] = useState(null);







    useEffect(()=>{



        const memory =

            recall();





        const behavior =

            LURBehaviorEngine.analyze(

                memory

            );







        if(

            behavior?.result?.priority

        ){



            const priority =

                behavior.result.priority;





            setPriorityModule(

                priority

            );





            onPriorityChange?.(

                priority

            );



        }







    },[]);









    const sortedModules =

        [

            ...modules

        ].sort((a,b)=>{





            if(

                a.name === priorityModule

            ){

                return -1;

            }



            if(

                b.name === priorityModule

            ){

                return 1;

            }



            return 0;



        });









    return (


        <div

            className="
                relative
            "

        >



            {

                sortedModules.map(module => (



                    <div

                        key={module.name}

                        className={`
                            transition
                            duration-300
                            ${
                                module.name === priorityModule

                                ?

                                "scale-110 border-cyan-400"

                                :

                                ""

                            }
                        `}

                    >


                        {

                            module.component

                            ?

                            module.component

                            :

                            module.name

                        }



                    </div>



                ))



            }



        </div>


    );

}