import express, { type Router } from 'express'

import {
	deleteProduct,
	getAddProducts,
	getAdmin,
	postAddProduct,
} from '@/controllers/admin.products'
import {
	getProductDetails,
	getProductswithQuery,
} from '@/controllers/user.products'

export const productRouter: Router = express.Router()
productRouter.use(express.urlencoded({ extended: true }))
productRouter.use(express.json())

productRouter.get('/', getProductswithQuery)
productRouter.get('/admin', getAdmin)
productRouter.route('/add').get(getAddProducts).post(postAddProduct)
productRouter.post('/delete', deleteProduct)

productRouter.route('/:id').get(getProductDetails)
