import { prisma } from "../Config/prisma";
import { ICompany } from "../Interfaces/models/company.model";
import { ICompanyService } from "../Interfaces/service/company_service.interface";

// Simulated in-memory data store for demonstration purposes
let companies: ICompany[] = [];
let nextId = 1;

export class CompanyService implements ICompanyService {
    async findAllCompanies(): Promise<ICompany[] | []> {
       const listCompanies = await prisma.company.findMany() as ICompany[];
       return listCompanies;
    }

    async findCompanyById(id: number): Promise<ICompany | object> {
        const company = await prisma.company.findUnique({
            where: { id }
        }) as ICompany | null;

        if(company){
            return company
        }else{
            return {
                message: "empresa não encontrada"
            }
        }
    }

    async createCompany(data: Omit<ICompany, "id" | "createdAt" | "updatedAt">): Promise<ICompany> {
       // Remove 'jobs' from data if present, as Prisma expects a nested object for related jobs
       const { jobs, ...companyData } = data as any;
       const company = await prisma.company.create({
           data: {
               ...companyData
               // If you want to create jobs together, use:
               // jobs: jobs ? { create: jobs } : undefined
           }
       }) as ICompany;
       return company;
    }

    async updateCompanyById(id: number, data: Partial<Omit<ICompany, "id" | "createdAt" | "updatedAt">>): Promise<ICompany> {
        const index = companies.findIndex(c => c.id === id);
        if (index === -1) {
            throw new Error("Company not found.");
        }
        companies[index] = {
            ...companies[index],
            ...data,
        };
        return companies[index];
    }

    async deletedCompanyById(id: number): Promise<object> {
        const index = companies.findIndex(c => c.id === id);
        if (index === -1) {
            throw new Error("Company not found.");
        }
        companies.splice(index, 1);
        return { success: true };
    }
}
   

