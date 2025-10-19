import { Request } from "express";


const createUser = async (req:Request) =>{
          console.log(req.body)

}

export const UserService = {
    createUser
}