/*
|--------------------------------------------------------------------------
|
|   LUR COMMAND SYSTEM
|
|   "Perintah adalah jembatan antara
|    pikiran dan tindakan."
|
|--------------------------------------------------------------------------
*/

class LURCommand {


    constructor(context) {

        this.context = context;

    }



    execute(command, payload = {}) {


        console.log(
            "LUR COMMAND:",
            command
        );


        switch(command) {


            case "OPEN_PANEL":

                return this.openPanel();



            case "CLOSE_PANEL":

                return this.closePanel();



            case "SYSTEM_STATUS":

                return this.systemStatus();



            case "REMEMBER":

                return this.remember(payload);



            default:

                return {

                    status: false,

                    message:
                    "Command tidak dikenal."

                };

        }

    }



    openPanel(){


        this.context.setState({

            panel:

            "ACTIVE"

        });


        return {

            status:true,

            action:"OPEN_PANEL"

        };


    }



    closePanel(){


        this.context.setState({

            panel:

            "HIDDEN"

        });


        return {

            status:true,

            action:"CLOSE_PANEL"

        };


    }



    systemStatus(){


        return {


            status:true,


            data:

            this.context.getState()


        };


    }



    remember(data){


        this.context.remember(data);



        return {


            status:true,


            saved:data


        };


    }


}


export default LURCommand;