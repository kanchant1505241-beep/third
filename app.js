import express from 'express'
import connectDb from './config/db.js'
import { CreateProduct } from './controller/ProductController.js'



const app = express()
app.use(express.json())


connectDb()
app.use('/product',CreateProduct)




app.listen(3000,()=>{
    console.log("Server is running");
})