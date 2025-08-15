import { IApplication } from "./application.model";

enum EContractType{
    Remoto,Presencial,Home_office,Hibrido
}
enum EModelOperation{
    CLT,CNPJ,Cooperado,Estagio,Jovem_aprendiz,Freelancer
}
export interface IJob{
    id:number,
    companyId:number,
    exclusivePcd:boolean,
    title:string,
    about:string,
    requirements:string,
    benfits:string,
    salary:number,
    contractType:EContractType,
    modelOperation:EModelOperation,
    city:string,
    state:string,
    applications:IApplication[] | null

}
