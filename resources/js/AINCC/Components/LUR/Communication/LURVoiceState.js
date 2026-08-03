/*
|--------------------------------------------------------------------------
|
|   LUR VOICE STATE ENGINE
|
|   "Sebelum AI berbicara,
|    AI harus memahami keadaan."
|
|--------------------------------------------------------------------------
*/


class LURVoiceState {



    constructor(){


        this.states = {


            idle:{

                message:
                "LUR standby. Waiting for interaction.",


                tone:
                "neutral"

            },




            awakening:{

                message:
                "Presence detected. Initializing response.",


                tone:
                "active"

            },




            charging:{

                message:
                "Connection established. Preparing projection.",


                tone:
                "processing"

            },




            projection:{

                message:
                "Projection sequence initiated.",


                tone:
                "system"

            },




            active:{

                message:
                "AINCC interface online.",


                tone:
                "ready"

            }


        };


    }






    get(state){



        return (

            this.states[state]

            ||

            this.states.idle

        );


    }







    custom(message,tone="neutral"){



        return {


            message,


            tone



        };


    }





}





export default new LURVoiceState();