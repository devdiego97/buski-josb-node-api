
enum UserType{
    ADMIN,CANDIDATE,RECRUITER,TEACHER
}

export interface IUser{
    id:number,
    name:string,
    photoUrl?:string  | null,
    lastname:string,
    email:string,
    password:string,
    type:UserType
}