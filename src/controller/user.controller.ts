import type { IncomingMessage, ServerResponse } from "http";
import { sendResponse } from "../uitility/sendResponse";
import { readUser } from "../service/user.service";
import { compileFunction } from "vm";

export const userController = (req : IncomingMessage, res : ServerResponse) =>{

    try{
        const url = req.url;
        const method = req.method;

     

         if(url === '/user' &&  method === 'GET'){
            const users = readUser();
            
            //sending the response
            sendResponse(res, 200, true, 'This is the user Route', users);
         }  


    }catch(err : any){
        sendResponse(
            res,
            500,
            false,
            err?.message || 'Internal Server Error'
        )
    }
}