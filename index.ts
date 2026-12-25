import type { Express, Request, Response } from 'express'

import express from 'express'
import mongoose from 'mongoose'

import { userRouter } from '@/routes/user.routes'
import { adminRouter } from '@/routes/admin.routes'
import { asyncTryCatch } from '@/utils/tryCatch'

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

app.use(express.static('public'))
app.set('view engine', 'ejs')

app.use('/products', userRouter)
app.use('/admin', adminRouter)

app.get('/', (_req, res) => {
	res.redirect('/products')
})

app.get(
	'/{*wildcard}',
	(_req: Request, res: Response<{ message: string }>): void => {
		res.status(404).json({ message: '404 Not Found' })
	}
)

await startServer()
