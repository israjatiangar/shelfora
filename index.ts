import type { Express, NextFunction, Request, Response } from 'express'

import express from 'express'
import session from 'express-session'
import mongoose from 'mongoose'
import MongoStore from 'connect-mongo'

import { userRouter } from '@/routes/user.routes'
import { adminRouter } from '@/routes/admin.routes'
import { asyncTryCatch } from '@/utils/tryCatch'
import { authRouter } from './routes/auth.routes'
import { ProductsModel } from './models/products.model'
import { products } from './data/products.db'
import { cartRouter } from './routes/cart.routes'

const PORT: number = 3000
const uri = process.env.MONGODB_URI
export async function startServer() {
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

	await ProductsModel.deleteMany({})
	await ProductsModel.insertMany(products)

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

app.use(
	session({
		secret: 'loggedIn',
		resave: false,
		saveUninitialized: true,
		store: new MongoStore({
			mongoUrl: uri,
			collectionName: 'Session',
		}),
	})
)
app.use((req: Request, res: Response, next: NextFunction) => {
	res.locals.isLoggedIn = req.session.isLoggedIn
	next()
})

app.use(express.static('public'))
app.set('view engine', 'ejs')
app.use(express.urlencoded())
app.use(express.json())

app.use('/auth', authRouter)
app.use('/products', userRouter)
app.use('/cart', cartRouter)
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
