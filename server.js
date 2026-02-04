import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDb from './config/db.js'
import authRoutes from "./routes/auth.js"
import productRoutes from "./routes/products.js"
import orderRoutes from './routes/orders.js'
dotenv.config()
await connectDb()
const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/auth',authRoutes)
app.use('/api/products',productRoutes)
app.use('/api/orders',orderRoutes)

app.listen(process.env.PORT,()=>{
    console.log("server is running on",process.env.PORT)
})