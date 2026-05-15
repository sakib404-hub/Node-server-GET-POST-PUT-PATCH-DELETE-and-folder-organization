import type { IncomingMessage, ServerResponse } from "http";
import { sendResponse } from "../uitility/sendResponse";

export const handleRouting = (req : IncomingMessage, res : ServerResponse)=>{
    try{

        const url = req.url;
        const method = req.method;

        if(url === '/favicon.ico'){
            res.writeHead(204);
            res.end();
        }else if(url === '/' && method === 'GET'){
            //? sending the response with another file
            sendResponse(res, 200, true, 'This is the Root Route');
        }
       

    }catch(err){
        
        res.writeHead(404, {
            'content-type' : 'application/json'
        })

        res.end(JSON.stringify({
            message : 'Internal Server Error',
            err
        }))
    }
}