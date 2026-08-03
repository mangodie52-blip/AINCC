import { useEffect, useState } from "react";
import ProjectionBeam from "../Projection/ProjectionBeam";


export default function ProjectionOriginController({

    active = false

}) {


    const [charge, setCharge] = useState(0);


    const [status, setStatus] = useState(
        "Standby"
    );





    useEffect(() => {


        if (!active) {


            setCharge(0);

            setStatus("Standby");

            return;

        }



        const timer = setInterval(() => {


            setCharge(prev => {


                const next =
                    prev + 1;


                if (next >= 100) {


                    clearInterval(timer);


                    setStatus(
                        "Projecting"
                    );


                    return 100;

                }



                if (next > 70) {


                    setStatus(
                        "Syncing"
                    );


                }
                else {


                    setStatus(
                        "Charging"
                    );


                }



                return next;


            });



        }, 40);



        return () => clearInterval(timer);



    }, [active]);






    return (

        <>


            <ProjectionBeam

                charge={charge}

            />



            <div

                className="
                    absolute

                    bottom-[40px]

                    left-1/2

                    -translate-x-1/2

                    text-cyan-200

                    text-xs

                    uppercase

                    tracking-[0.5em]

                "

            >

                {status}


                <span>

                    {" "}
                    {charge}%

                </span>


            </div>



        </>

    );

}