/*
|--------------------------------------------------------------------------
|
|   LUR VOICE EVENT SYSTEM
|
|   Event based voice controller
|
|   "Suara bukan respon otomatis,
|    tetapi tanda bahwa LUR memahami keadaan."
|
|--------------------------------------------------------------------------
*/


import LURVoice
from "./LURVoice";





class LURVoiceEvent {



    constructor(){


        this.voice =
            new LURVoice();



        this.events =
            new Set();



    }





    /*
    |--------------------------------------------------------------------------
    |
    | SPEAK ONCE
    |
    |--------------------------------------------------------------------------
    */


    speakOnce(

        event,

        message

    ){



        if(

            this.events.has(event)

        ){

            return;

        }




        this.events.add(

            event

        );




        console.log(

            "[LUR VOICE EVENT]",

            event

        );




        this.voice.speak(

            message

        );


    }







    /*
    |--------------------------------------------------------------------------
    |
    | RESET EVENT
    |
    |--------------------------------------------------------------------------
    */


    reset(event){


        this.events.delete(

            event

        );


    }







    /*
    |--------------------------------------------------------------------------
    |
    | CLEAR MEMORY
    |
    |--------------------------------------------------------------------------
    */


    clear(){


        this.events.clear();


    }



}


export default LURVoiceEvent;