import express, { json } from 'express'
import authRouter from './routers/auth.route.js'

const app = express()

app.use(express.json())

/** auth router v1 */
app.use("/api/v1/auth",authRouter)

export default app;