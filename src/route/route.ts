import type { IncomingMessage, ServerResponse } from "http";
import { sendResponse } from "../uitility/sendResponse";
import { userController } from "../controller/user.controller";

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
        }else if(url?.startsWith('/user')){

            //? sending the user controller to the controller so that the code doesn't get messy
            userController(req, res);
        }else{
            sendResponse(res, 404, false, 'Page Not Found');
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