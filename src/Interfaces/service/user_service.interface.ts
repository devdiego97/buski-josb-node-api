import { IUser } from "../models/user.interface";


export interface IUserService{

    findAllUsers():Promise<IUser[] | []>
    findUserById(id:number):Promise<IUser | object>
    createUser(data: Omit<IUser, 'id' | 'createdAt' | 'updatedAt'>): Promise<IUser>;
    updateUserById(id: number, data: Partial<Omit<IUser, 'id' | 'createdAt' | 'updatedAt'>>): Promise<IUser>
    deletedUserById(id: number): Promise<object>;

}