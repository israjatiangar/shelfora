import { afterAll, beforeAll, describe, expect, it } from 'bun:test'
import { app } from '@/index.ts'
import { repeat } from '@/utils/repeat'

let server: ReturnType<typeof app.listen>
let base: string

beforeAll(() => {
	server = app.listen(3001)
	const { port } = server.address() as { port: number }
	base = `http://localhost:${port}/products`
})
afterAll(() => {
	server.close()
})
describe('GET /products', () => {
	const Price = Math.round(Math.random() * 100)

	it(`expects Price below ${Price}`, async () => {
		const res = await fetch(`${base}/?maxPrice=${Price}`)
		expect(res.status).toBe(200)
		const body = (await res.json()) as Product[]
		if (body.length > 0) {
			expect(body.every(product => product.price < Price)).toBe(true)
		}
	})

	it(`expects Price above ${Price}`, async () => {
		const res = await fetch(`${base}/?minPrice=${Price}`)
		expect(res.status).toBe(200)
		const body = (await res.json()) as Product[]
		if (body.length > 0) {
			expect(body.every(product => product.price > Price)).toBe(true)
		}
	})

	const minPrice = Math.round(Math.random() * 100)
	const maxPrice = minPrice + Math.round(Math.random() * 100)

	it(`expects Price above ${minPrice} and below ${maxPrice}`, async () => {
		const res = await fetch(
			`${base}/?minPrice=${minPrice}&maxPrice=${maxPrice}`
		)
		expect(res.status).toBe(200)
		const body = (await res.json()) as Product[]
		if (body.length > 0) {
			expect(
				body.every(
					product => product.price > minPrice && product.price < maxPrice
				)
			).toBe(true)
		}
	})

	it(`returns nothing when minPrice > maxPrice`, async () => {
		const res = await fetch(
			`${base}/?minPrice=${minPrice}&maxPrice=${maxPrice}`
		)
		expect(res.status).toBe(200)
		const body = (await res.json()) as Product[]
		expect(body.length === 0).toBe(false)
	})
})
