import express from 'express'
import type { Express, Request, Response } from 'express'

import { userRouter } from '@/routes/user.routes'
import { connect } from '@/utils/db.utils'
import { adminRouter } from '@/routes/admin.routes'

const PORT: number = 3000
export const app: Express = express()

app.use(express.static('public'))
app.set('view engine', 'ejs')
userRouter.use(express.urlencoded({ extended: true }))
userRouter.use(express.json())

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

await connect(() => {
	app.listen(PORT, (): void => {
		console.log(`Server Started at http://localhost:${PORT}`)
	})
})
