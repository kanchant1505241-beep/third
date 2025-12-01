import express from 'express'
import { CreateProduct } from '../controller/ProductController'



export const productroute = express.Router()
productroute.post('/createProduct',CreateProduct)