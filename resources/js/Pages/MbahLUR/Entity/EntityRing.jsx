import { useMemo } from "react";


export default function EntityRing({

    aware = false,

    charge = 0

}) {


    let state = "IDLE";


if(aware){

    state = "AWARE";

}


if(charge > 0){

    state = "CHARGING";

}


if(charge >= 100){

    state = "ONLINE";

}





    const dots = useMemo(()=>{


        return Array.from(
            {length:8},
            (_,index)=>index
        );


    },[]);







    let ringClass = [

        "absolute",

        "rounded-full",

        "border",

        "transition-all",

        "duration-700"


    ];




    if(state === "IDLE"){

        ringClass.push(

            "h-52",

            "w-52",

            "border-cyan-300/20",

            "entity-idle-ring"

        );

    }




    if(state === "AWARE"){

        ringClass.push(

            "h-56",

            "w-56",

            "border-cyan-300/50",

            "entity-aware-ring"

        );

    }




    if(state === "CHARGING"){

        ringClass.push(

            "h-64",

            "w-64",

            "border-cyan-200/80",

            "entity-charge-ring"

        );

    }




    if(state === "ONLINE"){

        ringClass.push(

            "h-72",

            "w-72",

            "border-white",

            "entity-online-ring"

        );

    }







    return (

        <div

            className="
                absolute
                inset-0
                flex
                items-center
                justify-center
                pointer-events-none
            "

        >



            {/* MAIN RING */}


            <div

                className={
                    ringClass.join(" ")
                }

            />






            {/* SCANNER */}


            {
                state !== "IDLE" && (

                    <div

                        className="
                            absolute
                            h-40
                            w-40
                            rounded-full
                            border
                            border-cyan-200/30
                            entity-scanner
                        "

                    />

                )
            }








            {/* ENERGY DOTS */}


            {/* ENERGY DOTS */}

{
    dots.map((dot)=>(


        <span

            key={dot}

            className={
                
                charge > 0

                ?

                "absolute h-1 w-1 rounded-full bg-cyan-100 entity-dot-active"

                :

                "absolute h-1 w-1 rounded-full bg-cyan-100"

            }


            style={{

                transform:
                `rotate(${dot * 45}deg) translateY(-105px)`

            }}

        />


    ))
}






            {/* STATUS */}


            <div

                className="
                    absolute
                    -bottom-16
                    text-[10px]
                    uppercase
                    tracking-[0.5em]
                    text-cyan-200
                "

            >

                {state}

            </div>



        </div>

    );


}