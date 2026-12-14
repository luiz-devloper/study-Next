import expresss from "express";
import { createServer } from "http";
import { setRoutes } from "./routes.js";
import cors from "cors"

const app = expresss();
const server = createServer(app);
app.use(cors())
app.use(expresss.json())

setRoutes(app);

server
    .listen(3000)
    .on("listening", () => {
        console.log("servidor rodando na porta 3000");
    })
