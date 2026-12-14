import express from 'express'
import type { Express, Request, Response } from 'express'

import { productRouter } from './routes/products'

const PORT: number = 3000
export const app: Express = express()

app.use(express.static('public'))
app.set('view engine', 'ejs')

app.use('/products', productRouter)

app.use('/', (_req, res) => {
	res.redirect('/products')
})

app.use(
	'/{*wildcard}',
	(_req: Request, res: Response<{ message: string }>): void => {
		res.status(404).json({ message: '404 Not Found' })
	}
)

app.listen(PORT, (): void => {
	console.log(`Server Started at http://localhost:${PORT}`)
})
