import express, { type Router } from 'express'

import { addProduct } from '@/controllers/admin.products'
import {
	getProductDetails,
	getProductswithQuery,
} from '@/controllers/user.products'

export const productRouter: Router = express.Router()
productRouter.use(express.urlencoded({ extended: true }))
productRouter.use(express.json())

productRouter.get('/', getProductswithQuery)
productRouter
	.route('/add')
	.get((_req, res) => res.render('products/add'))
	.post(addProduct)

productRouter.route('/:id').get(getProductDetails)
