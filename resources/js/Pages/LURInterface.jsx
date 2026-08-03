import {
    LUR
} from "@/AINCC/Components/LUR";


export default function LURInterface(){


    return (

        <main

            className="
                relative
                h-screen
                w-full
                overflow-hidden
                bg-black
            "

        >

            {/*

                AINCC LUR INTERFACE

                Layer ini menghubungkan:

                AINCC Space
                    ↓
                LUR Core
                    ↓
                LUREntity
                    ↓
                LUR Projection


            */}


            <LUR />


        </main>

    );


}