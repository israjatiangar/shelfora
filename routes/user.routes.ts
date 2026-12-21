import { Router } from 'express'

import {
	getProductDetails,
	getProductswithQuery,
	getUserHome,
} from '@/controllers/user.products'

export const userRouter: Router = Router()

userRouter.get('/all', getProductswithQuery)
userRouter.get('/', getUserHome)
userRouter.route('/:id').get(getProductDetails)
