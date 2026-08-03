import EventBus from "./EventBus.js";



EventBus.on(
    "LUR_READY",
    (data) => {

        console.log("EVENT RECEIVED:", data);

    }
);

class LURBridge {


    constructor() {

        this.status = "INITIALIZING";

        this.init();

    }



    init() {

        this.status = "ONLINE";


        console.log(`
=================================
 LUR BRIDGE CONNECTED
 STATUS : ${this.status}
=================================
        `);


        EventBus.emit(
            "LUR_READY",
            {
                system: "LUR",
                bridge: "CONNECTED",
                timestamp: new Date()
            }
        );

    }



    send(event, payload = {}) {

        EventBus.emit(
            event,
            {
                source: "LURBridge",
                payload,
                timestamp: new Date()
            }
        );

    }



}


export default new LURBridge();