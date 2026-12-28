import { beforeAll, afterAll, expect } from 'bun:test'

import { products } from '@/data/products.db'
import { app } from '@/index'
import { ProductsModel } from '@/models/products.model'

const start = performance.now()

if (!process.env.MONGODB_URI?.endsWith('_test'))
	throw new Error("Can't Run tests on a non-test Database")

let server: ReturnType<typeof app.listen>
const STARBOARD = 3001
export const BASE_URL = {
	add: `http://localhost:${STARBOARD}/admin/products/add`,
	delete: `http://localhost:${STARBOARD}/admin/products/delete`,
	all: `http://localhost:${STARBOARD}/products/all`,
	id: `http://localhost:${STARBOARD}/products`,
	login: `http://localhost:${STARBOARD}/auth/login`,
} as const

beforeAll(async () => {
	await ProductsModel.insertMany(products)
	console.log('Test DB loaded in: ', performance.now() - start)
	server = app.listen(STARBOARD)
	console.log(`testing on http://localhost:${STARBOARD}`)
})

afterAll(async () => {
	await ProductsModel.deleteMany({})
	console.log('Completed all Tests in: ', performance.now() - start)
	server.close()
})

export const names = (arr: Product[] | ProductWithID[]): string[] =>
	arr.map(item => item.name)

export const getProducts = async (query = '') => {
	const res = await fetch(`${BASE_URL.all}/${query}`)
	expect(res.status).toBe(200)
	return (await res.json()) as Product[]
}
