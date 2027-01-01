import type { Express, NextFunction, Request, Response } from 'express'

import express from 'express'
import session from 'express-session'
import mongoose from 'mongoose'
import MongoStore from 'connect-mongo'
import { userRouter } from '@/routes/user.routes'
import { adminRouter } from '@/routes/admin.routes'
import { asyncTryCatch } from '@/utils/tryCatch'
import { authRouter } from '@/routes/auth.routes'
import { cartRouter } from '@/routes/cart.routes'

const PORT: number = 3000
const mongoUrl = process.env.MONGODB_URL
if (mongoUrl === undefined) {
	throw Error('MONGODB_URI is not set')
}
const sessionOption = {
	secret: 'loggedIn',
	resave: false,
	saveUninitialized: true,
	store: new MongoStore({
		mongoUrl: mongoUrl,
		collectionName: 'Session',
	}),
}

export async function startServer() {
	const [, connectionError] = await asyncTryCatch(
		async () => await mongoose.connect(mongoUrl!)
	)

	if (connectionError !== null) {
		console.error("Couldn't Connect to Mongo Db")
		process.exit(1)
	}

	app.listen(PORT, (): void => {
		console.log(`Server Started at http://localhost:${PORT}`)
	})
}

function setLoginStatus(req: Request, res: Response, next: NextFunction) {
	res.locals.isLoggedIn = req.session.isLoggedIn
	next()
}
function showErrorPage(
	_req: Request,
	res: Response<{ message: string }>
): void {
	res.status(404).render('error')
}

startServer()

export const app: Express = express()
app.use(session(sessionOption))
app.use(setLoginStatus)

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
app.get('/*wildcard', showErrorPage)
