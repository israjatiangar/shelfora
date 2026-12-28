import { Router } from 'express'

import {
	getProductDetails,
	getProductswithQuery,
	getUserHome,
} from '@/controllers/user.controller'

export const userRouter: Router = Router()

userRouter.get('/all', getProductswithQuery)
userRouter.get('/', getUserHome)
userRouter.get('/:id', getProductDetails)
