import { Router } from 'express'

import {
	getProductDetails,
	getProductswithQuery,
} from '@/controllers/user.products'

export const userRouter: Router = Router()

userRouter.get('/', getProductswithQuery)
userRouter.route('/:id').get(getProductDetails)
