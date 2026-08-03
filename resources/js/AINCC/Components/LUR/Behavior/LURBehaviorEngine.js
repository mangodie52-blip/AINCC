/*
|--------------------------------------------------------------------------
|
|   LUR BEHAVIOR ENGINE
|
|   "Memory memberi data,
|    behavior memberi arah."
|
|--------------------------------------------------------------------------
*/


class LURBehaviorEngine {



    constructor(){


        this.rules = [

            {

                name:
                "FACTORY_PRIORITY",


                condition:
                (memory)=>{


                    return this.countModule(

                        memory,

                        "FACTORY"

                    ) >= 3;


                },


                action:{

                    priority:
                    "FACTORY"

                }


            },




            {

                name:
                "SYSTEM_PRIORITY",


                condition:
                (memory)=>{


                    return this.countModule(

                        memory,

                        "SYSTEM"

                    ) >= 3;


                },


                action:{

                    priority:
                    "SYSTEM"

                }


            }




        ];



    }







    /*
    |--------------------------------------------------------------------------
    | ANALYZE MEMORY
    |--------------------------------------------------------------------------
    */


    analyze(memory=[]){



        for(
            const rule of this.rules
        ){



            if(

                rule.condition(
                    memory
                )

            ){


                return {


                    behavior:
                    rule.name,


                    result:
                    rule.action



                };


            }



        }





        return {


            behavior:
            "NORMAL",


            result:null



        };



    }








    /*
    |--------------------------------------------------------------------------
    | COUNT USER ACTION
    |--------------------------------------------------------------------------
    */


    countModule(

        memory,

        module


    ){



        return memory.filter(

            item =>


                item.data?.module === module


                &&


                item.data?.action ===

                "OPEN_HOLOGRAM_MODULE"



        ).length;



    }







    /*
    |--------------------------------------------------------------------------
    | FUTURE ADAPTATION
    |--------------------------------------------------------------------------
    */


    suggest(memory=[]){


        const result =

            this.analyze(
                memory
            );



        if(

            result.result

        ){


            return result.result.priority;


        }




        return null;



    }





}





export default new LURBehaviorEngine();