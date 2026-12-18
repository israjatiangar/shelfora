import express from 'express'
import type { Express, Request, Response } from 'express'

import { productRouter } from '#/routes/products.routes.ts'
import { connect } from '#/utils/db.utils.ts'

const PORT: number = 3000
export const app: Express = express()
app.use(express.static('public'))
app.set('view engine', 'ejs')

app.use('/products', productRouter)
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
