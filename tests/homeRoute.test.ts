import { describe, expect, it } from 'bun:test'
import { BASE_URL, names } from '@/tests/setup'
import { products as productsFromLocal } from '@/data/products.db'
import { zodProductSchema } from '@/schema/products.schema'

describe('GET /products', () => {
	it('gets 5 categories with list of products for each', async () => {
		const res = await fetch(`${BASE_URL.id}`)
		expect(res.status).toBe(200)
		const productsByCategory = (await res.json()) as Record<
			string,
			ProductWithID[]
		>

		expect(Object.entries(productsByCategory).length).toEqual(5)

		const localProductsByCategory: Record<string, ProductInput[]> = {}

		for (const product of productsFromLocal) {
			const parsedProduct = zodProductSchema.parse(product)
			for (const category of parsedProduct.category) {
				localProductsByCategory[category] ??= []
				localProductsByCategory[category].push(product)
			}
		}

		for (const category in productsByCategory) {
			const testProducts = productsByCategory[category]
			const expectProducts = localProductsByCategory[category]
			expect(testProducts).not.toBeNil()
			expect(expectProducts).not.toBeNil()
			expect(names(testProducts!)).toEqual(names(expectProducts!))
		}
	})
})
