import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import sendResponse from "../../shared/sendResponse";
import { UserService } from "./user.service";

const createUser = catchAsync(async (req:Request, res:Response) =>{
    const result = await UserService.createUser(req)
    console.log("result", result);

    sendResponse(res, {
        statusCode:201,
        success:true,
        message:"Patient created successfully",
        data:result
    })
})





export const UserController = {
    createUser
}