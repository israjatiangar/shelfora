import { describe, expect, it } from 'bun:test'
import { BASE_URL, names } from '@/tests/setup.test'
import { products } from '@/data/products.db'

describe('GET /products', () => {
	it('gets 5 categories with list of products for each', async () => {
		const res = await fetch(`${BASE_URL.id}`)
		expect(res.status).toBe(200)
		const productsByCategory = (await res.json()) as Record<
			string,
			ProductWithID[]
		>

		expect(Object.entries(productsByCategory).length).toEqual(5)

		const match: Record<string, Product[]> = {}

		products.forEach(product => {
			product.category.forEach(cat => {
				match[cat] ??= []
				match[cat].push(product)
			})
		})

		for (let category in productsByCategory) {
			expect(match[category]).not.toBeNil()
			expect(names(productsByCategory[category] as ProductWithID[])).toEqual(
				names(match[category] as Product[])
			)
		}
	})
})
