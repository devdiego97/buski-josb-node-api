import { ICompany } from "../models/company.model";


export interface ICompanyService{
    findAllCompanies():Promise<ICompany[] | []>
      findCompanyById(id:number):Promise<ICompany | object>
        createCompany(data: Omit<ICompany, 'id' | 'createdAt' | 'updatedAt'>): Promise<ICompany>;
        updateCompanyById(id: number, data: Partial<Omit<ICompany, 'id' | 'createdAt' | 'updatedAt'>>): Promise<ICompany>
        deletedCompanyById(id: number): Promise<object>;
}