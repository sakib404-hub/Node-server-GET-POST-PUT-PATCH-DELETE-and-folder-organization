import { createServer, IncomingMessage, Server, ServerResponse } from "http";
import { handleRouting } from "./route/route";

const server : Server = createServer((req : IncomingMessage, res : ServerResponse)=>{

    handleRouting(req, res); 
    //? calling the handle Route function for determining  routes so that the code remains safe
})

server.listen(5000, ()=>{
    console.log(`This sever is listening from : 5000`);
})