import { IUserService } from "../Interfaces/service/user_service.interface";
import { UserService } from "../Services/user.service";
import { Request,Response } from "express";


const userService=new UserService();
export class UserController{
   

    async getAllUsers(req:Request,res:Response) {
          try {
                const users = await userService.findAllUsers();
                 res.json(users).status(200)     
                  } catch (error) {
                console.error('Error fetching users:', error);
               res.status(500).json({ error: 'Failed to fetch users' });
          }
     }
    
     // Additional methods for handling user operations can be added here





}