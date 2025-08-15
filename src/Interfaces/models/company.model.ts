import { IJob } from "./job.model"

enum typeCompany{

}

export interface ICompany{
    id:number,
    recruiterId:number,
    name:string,
    cnpj:string,
    valuesCompany:string,
    city:string,
    state:string,
    logoUrl:string | null
    coverUrl:string | null,
    about:string,
    jobs?:IJob[] | null


}