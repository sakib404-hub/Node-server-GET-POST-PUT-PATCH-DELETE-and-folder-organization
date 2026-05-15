import type { IncomingMessage, ServerResponse } from "http";
import { sendResponse } from "../uitility/sendResponse";
import { readUser, writeUser } from "../service/user.service";
import { compileFunction } from "vm";
import type { User } from "../types/user";
import { parseBody } from "../uitility/utility";

export const userController = async(req : IncomingMessage, res : ServerResponse) =>{

    try{
        const url = req.url;
        const method = req.method;

        //? getting the id of the particular user
        const urlParts = url?.split('/');
        const id = urlParts && urlParts[1] === 'user' ? Number(urlParts[2]) : null;


         if(url === '/user' &&  method === 'GET'){
            const users = readUser();
            
            //sending the response
            sendResponse(res, 200, true, 'This is the user Route', users);
         }  else if(method === 'GET' && id !== null){

            const users = readUser();
            const particularUser = users.find((u : User) => u.id === id);

            if(!particularUser){
                return sendResponse(res, 200, false, 'User Do not Exists')
            }

            sendResponse(res, 200, true, 'User Retrived Successfully', particularUser)

         }else if(url === '/user' && method === 'POST'){

            // getting the requested body so that i can put it in the user
            const body = await parseBody(req);

            //? getting all the user information and putting it togather
            const users = readUser();
            users.push(body);

            //? saving the information to file or the database
            writeUser(users)

           return sendResponse(res,201,true,'User created successfully',body);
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