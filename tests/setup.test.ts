import { beforeAll, afterAll, expect } from 'bun:test'

import { products } from '@/data/products.db'
import { app } from '@/index'
import { ProductsModel } from '@/models/products.model'

if (!process.env.MONGODB_URI?.endsWith('_test'))
	throw new Error("Can't Run tests on a non-test Database")

let server: ReturnType<typeof app.listen>
const STARBOARD = 3001
export const BASE_URL = `http://localhost:${STARBOARD}/products/all`

beforeAll(async () => {
	await ProductsModel.insertMany(products)
	server = app.listen(STARBOARD)
	console.log(`testing on http://localhost:${STARBOARD}`)
})

afterAll(async () => {
	await ProductsModel.deleteMany({})
	server.close()
})

export const names = (arr: Product[]) => arr.map(item => item.name)

export const getProducts = async (query = '') => {
	const res = await fetch(`${BASE_URL}/${query}`)
	expect(res.status).toBe(200)
	return (await res.json()) as Product[]
}
