import { Router } from "express";
import { CompanyController } from "../../Controller/company.controller";


const companyController=new CompanyController()
const companyRoutes=Router()

companyRoutes.get("/", companyController.getAllCompanies);
companyRoutes.get("/:id", companyController.getCompanyById);
companyRoutes.post("/", companyController.createCompany);
companyRoutes.put("/:id", companyController.updateCompany);
companyRoutes.delete("/:id", companyController.deleteCompany);

export default companyRoutes