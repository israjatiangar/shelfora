import { Router } from 'express'
import {
	deleteProduct,
	getAddProducts,
	postUpdateProducts,
	postAddProduct,
} from '@/controllers/admin.controller'
import {
	getFilteredProducts,
	getProductDetails,
} from '@/controllers/user.controller'

export const adminRouter: Router = Router()

adminRouter.use((_req, res, next) => {
	res.locals.isAdmin = true
	next()
})

adminRouter.get('/products', getFilteredProducts)
adminRouter.route('/products/add').get(getAddProducts).post(postAddProduct)
adminRouter.post('/products/update', postUpdateProducts)
adminRouter.post('/products/delete', deleteProduct)
adminRouter.get('/products/:id', getProductDetails)
