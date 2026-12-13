import { getProducts } from '@/controllers/products'
import express, { type Router } from 'express'

export const productRouter: Router = express.Router()

productRouter.get('/', getProducts.byQuery)

productRouter.get('/:id', getProducts.byID)
