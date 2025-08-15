import { Router } from 'express';
import userRoutes from './routers/user.routes';
import companyRoutes from './routers/company.routes';


export const Routes = Router();


Routes.use('/users', userRoutes);
Routes.use('/companies', companyRoutes);

export default Routes;
