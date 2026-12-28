import {
	authLogin,
	authLoginPage,
	authLogout,
} from '@/controllers/auth.controller'
import { Router } from 'express'

export const authRouter = Router()
authRouter.route('/login').get(authLoginPage).post(authLogin)
authRouter.use('/logout', authLogout)
