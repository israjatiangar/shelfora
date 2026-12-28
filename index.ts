import type { Express, NextFunction, Request, Response } from 'express'

import express from 'express'
import mongoose from 'mongoose'

import { userRouter } from '@/routes/user.routes'
import { adminRouter } from '@/routes/admin.routes'
import { asyncTryCatch } from '@/utils/tryCatch'
import { authRouter } from './routes/auth.routes'
import { Cookie } from 'express-session'

export async function startServer() {
	const PORT: number = 3000
	const uri = process.env.MONGODB_URI

	if (uri === undefined) {
		console.error('MONGODB_URI is not set')
		process.exit(1)
	}

	const [, connectionError] = await asyncTryCatch(
		async () => await mongoose.connect(uri)
	)

	if (connectionError !== null) {
		console.error("Couldn't Connect to Mongo Db")
		process.exit(1)
	}

	app.listen(PORT, (): void => {
		console.log(`Server Started at http://localhost:${PORT}`)
	})
}

export const app: Express = express()

declare global {
	namespace Express {
		interface Request {
			isLoggedIn?: boolean
		}
	}
}

app.use((req: Request, res: Response, next: NextFunction) => {
	req.isLoggedIn =
		req.get('Cookie')?.split('; ').includes('isLoggedIn=true') ?? false
	res.locals.isLoggedIn = req.isLoggedIn
	next()
})

app.use(express.static('public'))
app.set('view engine', 'ejs')

app.use('/auth', authRouter)
app.use('/products', userRouter)
app.use('/admin', adminRouter)

app.get('/', (_req, res) => {
	res.redirect('/products')
})

app.get(
	'/*wildcard',
	(_req: Request, res: Response<{ message: string }>): void => {
		res.status(404).render('error')
	}
)

await startServer()
