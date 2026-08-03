import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import "./core/LURBridge.js";
import bridgeRoutes from "./routes/bridge.routes.js";


dotenv.config();


const app = express();


app.use(cors());
app.use(express.json());
app.use(
    "/api",
    bridgeRoutes
);

const PORT = process.env.PORT || 5050;


app.get("/", (req, res) => {

    res.json({
        system: "AINCC Bridge",
        status: "ONLINE",
        layer: "LUR Control Bridge",
        time: new Date()
    });

});


app.listen(PORT, () => {

    console.log(`
=================================
 AINCC BRIDGE ONLINE
 PORT : ${PORT}
 STATUS : READY
=================================
    `);

});