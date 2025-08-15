import { Router,Request,Response } from "express";
import { UserController } from "../../Controller/user.controller";
import { UserService } from "../../Services/user.service";

const userRoutes=Router()
const userController=new UserController();

userRoutes.get("/",userController.getAllUsers);


export default userRoutes   