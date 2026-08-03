import express from "express";

import NCCService from "../services/NCCService.js";


const router = express.Router();



router.get(
    "/status",
    (req, res) => {


        res.json({

            system: "AINCC Bridge",

            status: "ONLINE",

            timestamp: new Date()

        });


    }
);



router.get(
    "/ncc",
    (req, res) => {


        res.json(

            NCCService.getStatus()

        );


    }
);



export default router;