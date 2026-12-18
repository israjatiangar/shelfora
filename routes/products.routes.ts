import {
	getProducts,
	postProducts,
} from '@/controllers/products.controllers.ts'
import express, { type Router } from 'express'

export const productRouter: Router = express.Router()

productRouter.get('/', getProducts.byQuery)
productRouter.use(express.urlencoded({ extended: true }))
productRouter.use(express.json())
productRouter
	.route('/add')
	.get((_req, res) => res.render('products/add'))
	.post(postProducts.add)

productRouter.route('/:id').get(getProducts.byID)
