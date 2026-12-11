import express, { type Express } from 'express'

const PORT = 3000

const app: Express = express()

app.use('/', (_req, res) => {
	res.send('hi')
})

app.listen(PORT, () => {
	console.log(`Server Started at http://localhost:${PORT}`)
})
