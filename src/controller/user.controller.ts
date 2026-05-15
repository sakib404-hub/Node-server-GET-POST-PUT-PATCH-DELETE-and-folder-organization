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
         }else if((method === 'PUT' || method === 'PATCH') && id !== null){
            //getting the updated body
            const body = await parseBody(req);

            //? getting all the user and the index of the updated user
            const users = readUser();
            const index = users.findIndex((u : User) => u.id === id);

            if(index === -1){
                return sendResponse(res, 404, false, 'User Not Found!');
            }
            
            users[index]= {
                id : users[index].id,
                ...body
            }
            writeUser(users);

            sendResponse(res, 200, true, 'User Updated Successfully', users[index]);
         }else if(method === 'DELETE' && id !== null){
        
            const users = readUser();
            const index = users.findIndex((u : User)=> u.id === id);
            const deletedInformation = users[index];
            
            if(index === -1){
                return sendResponse(res, 404, false, 'User Not Found!');
            }

            users.splice(index, 1);
            writeUser(users);
           sendResponse(res, 200, true, "User deleted successfully", deletedInformation);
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