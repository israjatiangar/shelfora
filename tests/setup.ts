import { beforeAll, afterAll, expect } from 'bun:test'
import { redis } from 'bun'
import { products } from '@/data/products.db'
import { app } from '@/index'
import { ProductsModel } from '@/models/products.model'
import { zodProductSchema } from '@/schema/products.schema'

const start = performance.now()
const usingMongoTestDb = process.env.MONGODB_URL?.endsWith('_test')
const usingRedisTestDb = process.env.REDIS_URL?.endsWith('/15')
if (!usingMongoTestDb && !usingRedisTestDb)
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
	redis.flushall()
	const parsedProducts = products.map(product =>
		zodProductSchema.parse(product)
	)
	await ProductsModel.insertMany(parsedProducts)
	console.log('Test DB loaded in: ', performance.now() - start)
	server = app.listen(STARBOARD)
	console.log(`testing on http://localhost:${STARBOARD}`)
})

afterAll(async () => {
	await ProductsModel.deleteMany({})
	console.log('Completed all Tests in: ', performance.now() - start)
	server.close()
})

export const names = (arr: { name: string }[]): string[] =>
	arr.map(item => item.name).sort()

export const getTestProducts = async (query = '') => {
	const res = await fetch(`${BASE_URL.all}/${query}`)
	expect(res.status).toBe(200)
	return (await res.json()) as Product[]
}
