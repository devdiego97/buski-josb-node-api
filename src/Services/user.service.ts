import { prisma } from "../Config/prisma";
import { IUser } from "../Interfaces/models/user.interface";
import { IUserService } from "../Interfaces/service/user_service.interface";



export class UserService implements IUserService {
    
    async findAllUsers(): Promise<IUser[]> {
        try{
           const users=await prisma.user.findMany()
           return users as unknown as  IUser[]
        }catch(e){
            console.error(e);
              console.error(e);
           throw new Error('Falha ao listar usuários'); 
        }

    
    }
    findUserById(id: number): Promise<IUser | object> {
        throw new Error("Method not implemented.")
    }
    createUser(data: Omit<IUser, "id" | "createdAt" | "updatedAt">): Promise<IUser> {
        throw new Error("Method not implemented.")
    }
    updateUserById(id: number, data: Partial<Omit<IUser, "id" | "createdAt" | "updatedAt">>): Promise<IUser> {
        throw new Error("Method not implemented.")
    }
    deletedUserById(id: number): Promise<object> {
        throw new Error("Method not implemented.")
    }



}