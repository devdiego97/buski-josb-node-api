import { Request, Response } from "express";
import { CompanyService } from "../Services/company.service";


const companyService=new CompanyService()

export class CompanyController{

    async getAllCompanies(req:Request, res:Response) {
        const companies = await companyService.findAllCompanies();
        return res.json(companies);
    }

    async getCompanyById(req:Request, res:Response) {
        const { id } = req.params;
        const company = await companyService.findCompanyById(Number(id));
        return res.json(company);
    }

    async createCompany(req:Request, res:Response) {
        const newCompany = await companyService.createCompany(req.body);
        return res.status(201).json(newCompany);
    }

    async updateCompany(req:Request, res:Response) {
        const { id } = req.params;
        const updatedCompany = await companyService.updateCompanyById(Number(id), req.body);
        return res.json(updatedCompany);
    }

    async deleteCompany(req:Request, res:Response) {
        const { id } = req.params;
        await companyService.deletedCompanyById(Number(id));
        return res.status(204).send();
    }
}