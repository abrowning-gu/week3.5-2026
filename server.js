import express from "express";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {routes} from "./routes/routes.js"


const APP = express();
const SITEROOT = path.dirname(fileURLToPath(import.meta.url));
const httpServer = http.createServer(APP);

APP.use(express.static(path.join(SITEROOT,"www")));
APP.use(express.json());

routes(APP,SITEROOT);


httpServer.listen(3000,()=>{
    console.log("Server has started");
});