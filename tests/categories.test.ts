import { afterAll, beforeAll, describe, expect, it } from 'bun:test'
import { app } from '@/index.ts'
import type { Product } from '@/data/products.db'
import { repeat } from '@/utils/repeat'

let server: ReturnType<typeof app.listen>
let base: string

beforeAll(async () => {
	server = app.listen(3001)
	const { port } = server.address() as { port: number }
	base = `http://localhost:${port}/products`
})

afterAll(() => {
	server.close()
})

const Category = [
	'electronics',
	'outdoors',
	'sports',
	'audio',
	'travel',
	'fitness',
	'empty',
] as const

describe('GET /products', async() => {
	repeat(5, () => {
		const category = Category[Math.floor(Math.random() * Category.length)] ?? ''
		it(`expects products with ${category} as category`, async () => {
			const res = await fetch(`${base}/?category=${category}`)
			expect(res.status).toBe(200)
			const body = (await res.json()) as Product[]
			expect(body.every(product => product.category.includes(category))).toBe(
				true
			)
		})
	})
})
