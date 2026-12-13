import { afterAll, beforeAll, describe, expect, it } from 'bun:test'
import { app } from '@/index.ts'
import type { Product } from '@/data/products'
import { repeat } from '@/utils/repeat'

let server: ReturnType<typeof app.listen>
let base: string

beforeAll(() => {
	server = app.listen(3001)
	const { port } = server.address() as { port: number }
	base = `http://localhost:${port}`
})
afterAll(() => {
	server.close()
})

describe(`GET /`, () => {
	repeat(5, () => {
		const status = Math.random() >= 0.5
		it(`expects products matching inStock=${status}`, async () => {
			const res = await fetch(`${base}/?inStock=${status}`)
			expect(res.status).toBe(200)
			const body = (await res.json()) as Product[]
			expect(body.every(product => product.inStock === status)).toBe(true)
		})
	})
})

describe(`GET /`, () => {
	const someText = () => {
		const garbage = crypto.randomUUID().split('-').join('')
		const start = Math.floor(Math.random() * (garbage.length - 4))
		return garbage.slice(start, start + 5)
	}

	const badArgs = [someText(), 0, 1, 82093, {}, '']
	badArgs.forEach(item => inStockwithBadParam(String(item)))

	function inStockwithBadParam(arg: any) {
		it(`rejects ${arg} as Invalid Argument`, async () => {
			const res = await fetch(`${base}/?inStock=${arg}`)
			expect(res.status).toBe(400)
			const body = (await res.json()) as {}
			expect(Object.keys(body).includes('message')).toBe(true)
		})
	}
})
