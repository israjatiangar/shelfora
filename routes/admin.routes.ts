import { Router } from 'express'

import {
	deleteProduct,
	getAddProducts,
	getAdmin,
	getAdminProductDetails,
	postUpdateProducts,
	postAddProduct,
} from '@/controllers/admin.controller'

export const adminRouter: Router = Router()

adminRouter.use((_req, res, next) => {
	res.locals.isAdmin = true
	next()
})

adminRouter.get('/products', getAdmin)
adminRouter.route('/products/add').get(getAddProducts).post(postAddProduct)
adminRouter.post('/products/update', postUpdateProducts)
adminRouter.post('/products/delete', deleteProduct)
adminRouter.get('/products/:id', getAdminProductDetails)
