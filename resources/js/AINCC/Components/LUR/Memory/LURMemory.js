/*
|--------------------------------------------------------------------------
|
|   LUR MEMORY ENGINE
|
|   "Pengalaman menjadi pola,
|    pola menjadi pemahaman."
|
|--------------------------------------------------------------------------
*/


class LURMemory {



    constructor(){


        this.session = [];


        this.shortTerm = [];


        this.maxMemory = 50;


    }






    /*
    |--------------------------------------------------------------------------
    | ADD MEMORY
    |--------------------------------------------------------------------------
    */


    remember(data){



        const record = {


            id:
            Date.now(),



            timestamp:
            new Date(),



            data


        };



        this.session.push(
            record
        );



        this.shortTerm.push(
            record
        );





        this.limit();


        return record;


    }







    /*
    |--------------------------------------------------------------------------
    | LIMIT MEMORY
    |--------------------------------------------------------------------------
    */


    limit(){



        if(

            this.shortTerm.length >

            this.maxMemory

        ){



            this.shortTerm.shift();



        }


    }








    /*
    |--------------------------------------------------------------------------
    | GET MEMORY
    |--------------------------------------------------------------------------
    */


    recall(){



        return this.shortTerm;


    }








    /*
    |--------------------------------------------------------------------------
    | SEARCH PATTERN
    |--------------------------------------------------------------------------
    */


    search(key){



        return this.shortTerm.filter(

            item =>


                JSON.stringify(
                    item.data
                )
                .includes(key)


        );


    }








    /*
    |--------------------------------------------------------------------------
    | CLEAR SESSION
    |--------------------------------------------------------------------------
    */


    clear(){


        this.session = [];


        this.shortTerm = [];


    }




}





export default new LURMemory();