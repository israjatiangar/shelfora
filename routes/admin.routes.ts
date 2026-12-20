import { Router } from 'express'

import {
	deleteProduct,
	getAddProducts,
	getAdmin,
	getAdminProductDetails,
	getUpdateProducts,
	postAddProduct,
} from '@/controllers/admin.products'

export const adminRouter: Router = Router()

adminRouter.get('/products', getAdmin)
adminRouter.route('/products/add').get(getAddProducts).post(postAddProduct)
adminRouter
	.route('/products/update/:id')
	.get(getUpdateProducts)
	.post(postAddProduct)
adminRouter.post('/products/delete', deleteProduct)
adminRouter.get('/products/:id', getAdminProductDetails)
