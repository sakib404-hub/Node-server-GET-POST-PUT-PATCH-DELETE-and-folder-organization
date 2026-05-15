import path from "path"
import fs from "fs"



const filePath = path.join(process.cwd(), './src/database/user.json')

export const readUser = () =>{

    const users = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(users);
}

export const writeUser = (user : any) =>{
    fs.writeFileSync(filePath, JSON.stringify(user));
}