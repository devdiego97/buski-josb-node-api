import { IExperience } from "./experience.model";
import { ISkill } from "./skills.model";
import { ITrainning } from "./trainning.model";
import { IUser } from "./user.interface";


export interface ICurriculum{
    id:number,
    candidateId:number,
    datenasc:Date,
    gender:string,
    sex:string,
    isPcd:boolean,
    deficiency:string | null,
    linkedinUrl:string | null,
    githubUrl:string | null,
    experience:IExperience | null,
    trainnings:ITrainning[] | null,
    skills:ISkill[] | null,
    createdAt:Date,
    updatedAt:Date,
    user:IUser
}