import express from "express"
import helmet from "helmet"
import cors from "cors"
import { env } from "./Config/env"
import pinohttp from "pino-http"
import { logger } from "./Config/logger"
import Routes from "./Routes/route"




const app=express()
app.use(helmet())
app.use(pinohttp({ logger }))
app.use(cors({origin:env.CORS_ORIGIN,credentials:true}))
app.use('/api', Routes)

export default app