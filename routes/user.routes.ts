import { Router } from 'express'

import {
	getProductDetails,
	getProductswithQuery,
	getUserHome,
} from '@/controllers/user.controller'

export const userRouter: Router = Router()
userRouter.use((_req, res, next) => {
	res.locals.isAdmin = false
	next()
})
userRouter.get('/all', getProductswithQuery)
userRouter.get('/', getUserHome)
userRouter.get('/:id', getProductDetails)
