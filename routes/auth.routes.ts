import { Router } from 'express'
import {
	authLogin,
	authLoginPage,
	authLogout,
} from '@/controllers/auth.controller'

export const authRouter = Router()
authRouter.route('/login').get(authLoginPage).post(authLogin)
authRouter.use('/logout', authLogout)
