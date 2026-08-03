/*
|--------------------------------------------------------------------------
|
|   LUR VOICE GEN SYSTEM
|
|   "Sora mangrupikeun identitas
|    tina hiji kecerdasan."
|
|--------------------------------------------------------------------------
*/


class LURVoice {


    constructor() {


        /*
        |--------------------------------------------------------------------------
        | SYSTEM
        |--------------------------------------------------------------------------
        */

        this.enabled = false;

        this.recognition = null;

        this.synth =
            window.speechSynthesis;

        this.voices = [];


        /*
        |--------------------------------------------------------------------------
        | ENGINE
        |--------------------------------------------------------------------------
        |
        | browser
        | kokoro
        | eleven
        |
        |--------------------------------------------------------------------------
        */

        this.engine =
            "browser";


        /*
        |--------------------------------------------------------------------------
        | VOICE PROFILE
        |--------------------------------------------------------------------------
        */

        this.profile = {

            name:
                "LUR Guardian",

            language:
                "su-ID",

            gender:
                "male",

            style:
                "calm-intelligent",

            emotion:
                "guardian",

            rate:
                0.82,

            pitch:
                0.75,

            volume:
                1

        };


        this.language =
            this.profile.language;


        this.initialize();


    }






    /*
    |--------------------------------------------------------------------------
    |
    | INITIALIZE
    |
    |--------------------------------------------------------------------------
    */

    initialize() {


        if (this.synth) {


            console.log(
                "================================="
            );

            console.log(
                "LUR Voice GEN Ready"
            );

            console.log(
                "Engine :",
                this.engine
            );

            console.log(
                "Profile:",
                this.profile.name
            );

            console.log(
                "================================="
            );


            this.loadVoices();


            this.synth.onvoiceschanged =
                () => {

                    this.loadVoices();

                };

        }






        /*
        |--------------------------------------------------------------------------
        | SPEECH RECOGNITION
        |--------------------------------------------------------------------------
        */


        const SpeechRecognition =

            window.SpeechRecognition ||

            window.webkitSpeechRecognition;





        if (SpeechRecognition) {


            this.recognition =

                new SpeechRecognition();



            this.recognition.lang =
                this.language;



            this.recognition.continuous =
                false;



            this.recognition.interimResults =
                false;



            this.recognition.maxAlternatives =
                1;





            this.recognition.onstart =
                () => {


                    this.enabled = true;


                    console.log(

                        "LUR Ngadangukeun..."

                    );


                };






            this.recognition.onend =
                () => {


                    this.enabled = false;


                };






            this.recognition.onerror =
                (event) => {


                    console.warn(

                        "LUR Voice Error:",

                        event.error

                    );


                };


        }


    }






    /*
    |--------------------------------------------------------------------------
    |
    | LOAD AVAILABLE VOICES
    |
    |--------------------------------------------------------------------------
    */

        loadVoices() {


        this.voices =
            this.synth.getVoices();



        console.log(

            "================================="

        );



        console.log(

            "LUR Voice Library"

        );



        this.voices.forEach(


            (voice,index)=>{


                console.log(

                    index,

                    voice.name,

                    "|",

                    voice.lang

                );


            }


        );



        console.log(

            "================================="

        );


    }







    /*
    |--------------------------------------------------------------------------
    |
    | SELECT BEST VOICE
    |
    |--------------------------------------------------------------------------
    */


    getVoice(){


        const maleKeywords = [

            "male",

            "man",

            "david",

            "mark",

            "alex",

            "andrew",

            "google",

            "microsoft"

        ];




        /*
        |--------------------------------------------------------------------------
        | 1. Sunda Male
        |--------------------------------------------------------------------------
        */


        let voice =

            this.voices.find(

                v =>

                v.lang === "su-ID" &&

                maleKeywords.some(

                    key =>

                    v.name

                    .toLowerCase()

                    .includes(key)

                )

            );




        /*
        |--------------------------------------------------------------------------
        | 2. Indonesian Male
        |--------------------------------------------------------------------------
        */


        if(!voice){


            voice =

                this.voices.find(

                    v =>

                    v.lang.includes("id") &&

                    maleKeywords.some(

                        key =>

                        v.name

                        .toLowerCase()

                        .includes(key)

                    )

                );


        }




        /*
        |--------------------------------------------------------------------------
        | 3. Indonesian
        |--------------------------------------------------------------------------
        */


        if(!voice){


            voice =

                this.voices.find(

                    v =>

                    v.lang.includes("id")

                );


        }




        /*
        |--------------------------------------------------------------------------
        | 4. English Male
        |--------------------------------------------------------------------------
        */


        if(!voice){


            voice =

                this.voices.find(

                    v =>

                    v.lang.startsWith("en") &&

                    maleKeywords.some(

                        key =>

                        v.name

                        .toLowerCase()

                        .includes(key)

                    )

                );


        }




        /*
        |--------------------------------------------------------------------------
        | 5. First Available
        |--------------------------------------------------------------------------
        */


        if(!voice){


            voice =

                this.voices[0];


        }




        return voice;


    }







    /*
    |--------------------------------------------------------------------------
    |
    | SPEAK
    |
    |--------------------------------------------------------------------------
    */


    async speak(message){


        switch(this.engine){


            case "browser":

                return this.browserSpeak(message);



            case "kokoro":

                return this.kokoroSpeak(message);



            case "eleven":

                return this.elevenLabsSpeak(message);



            default:

                return this.browserSpeak(message);


        }


    }








    /*
    |--------------------------------------------------------------------------
    |
    | BROWSER ENGINE
    |
    |--------------------------------------------------------------------------
    */


    browserSpeak(message){


        if(!this.synth)
            return;



        this.synth.cancel();




        const utterance =

            new SpeechSynthesisUtterance(

                message

            );




        const voice =

            this.getVoice();




        if(voice){


            utterance.voice =
                voice;



            console.log(

                "LUR Browser Voice:",

                voice.name

            );


        }




        utterance.lang =
            this.profile.language;



        utterance.rate =
            this.profile.rate;



        utterance.pitch =
            this.profile.pitch;



        utterance.volume =
            this.profile.volume;





        this.synth.speak(

            utterance

        );


    }







    /*
    |--------------------------------------------------------------------------
    |
    | KOKORO ENGINE
    |
    |--------------------------------------------------------------------------
    */


       /*
    |--------------------------------------------------------------------------
    |
    | KOKORO ENGINE
    |
    |--------------------------------------------------------------------------
    */

    async kokoroSpeak(message){

        console.log(
            "[LUR] Kokoro Engine belum aktif."
        );

        // TODO:
        // Integrasi Kokoro TTS

    }







    /*
    |--------------------------------------------------------------------------
    |
    | ELEVENLABS ENGINE
    |
    |--------------------------------------------------------------------------
    */

    async elevenLabsSpeak(message){

        console.log(
            "[LUR] ElevenLabs Engine belum aktif."
        );

        // TODO:
        // Integrasi ElevenLabs

    }







    /*
    |--------------------------------------------------------------------------
    |
    | LISTEN
    |
    |--------------------------------------------------------------------------
    */

    listen(callback){


        if(!this.recognition){

            console.warn(
                "Speech Recognition teu sayogi."
            );

            return;

        }



        this.recognition.onresult =

            (event)=>{


                const text =

                    event.results[0][0]
                    .transcript;



                console.log(

                    "Pamaké:",

                    text

                );



                if(callback){

                    callback(text);

                }


            };



        this.recognition.start();


    }







    /*
    |--------------------------------------------------------------------------
    |
    | STOP
    |
    |--------------------------------------------------------------------------
    */

    stop(){


        if(this.recognition){

            this.recognition.stop();

        }



        if(this.synth){

            this.synth.cancel();

        }


    }







    /*
    |--------------------------------------------------------------------------
    |
    | CHANGE ENGINE
    |
    |--------------------------------------------------------------------------
    */

    setEngine(engine){

        this.engine = engine;

        console.log(

            "LUR Voice Engine:",

            this.engine

        );

    }







    /*
    |--------------------------------------------------------------------------
    |
    | CHANGE PROFILE
    |
    |--------------------------------------------------------------------------
    */

    setProfile(profile = {}){

        this.profile = {

            ...this.profile,

            ...profile

        };

        this.language =
            this.profile.language;

    }







    /*
    |--------------------------------------------------------------------------
    |
    | STATUS
    |
    |--------------------------------------------------------------------------
    */

    status(){

        return{

            system:
                "LUR Voice GEN",

            engine:
                this.engine,

            profile:
                this.profile.name,

            style:
                this.profile.style,

            language:
                this.profile.language,

            speech:
                !!this.synth,

            recognition:
                !!this.recognition,

            voices:
                this.voices.length,

            listening:
                this.enabled

        };

    }


}

export default LURVoice;

