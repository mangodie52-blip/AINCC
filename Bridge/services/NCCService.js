import EventBus from "../core/EventBus.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import "./core/LURBridge.js";
import "./services/NCCService.js";

class NCCService {


    constructor() {

        this.status = "INITIALIZING";

        this.ncc = {

            system: "NCC OS",

            status: "OFFLINE",

            telemetry: {}

        };


        this.init();

    }



    init() {


        this.status = "ONLINE";


        console.log(`
=================================
 NCC SERVICE INITIALIZED
 STATUS : ${this.status}
=================================
        `);



        EventBus.emit(

            "NCC_READY",

            {

                service: "NCCService",

                status: this.status,

                timestamp: new Date()

            }

        );


    }



    updateTelemetry(data) {


        this.ncc.telemetry = {

            ...this.ncc.telemetry,

            ...data

        };


        EventBus.emit(

            "NCC_TELEMETRY_UPDATE",

            this.ncc.telemetry

        );


    }



    getStatus() {


        return {

            service: "NCCService",

            status: this.status,

            ncc: this.ncc

        };


    }



}


export default new NCCService();