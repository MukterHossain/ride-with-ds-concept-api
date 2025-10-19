import express, { NextFunction, Request, Response } from 'express'
import { UserService } from './user.service';


const router = express.Router();


// router.get("/",  UserController.getAllFromDB)




router.post("/", UserService.createUser)


export const UserRoutes = router;