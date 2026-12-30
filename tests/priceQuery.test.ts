import { describe, expect, it } from 'bun:test'
import { products } from '@/data/products.db'
import { getTestProducts, names } from '@/tests/setup'

async function expectedProducts(
	query: string,
	filterLogic: (product: { price: number }) => boolean
) {
	const match = products.filter(filterLogic)
	expect(match.length).toBeGreaterThan(0)
	expect(match.length).toBeLessThan(products.length)

	const body = await getTestProducts(query)
	expect(names(body)).toEqual(names(match))
}

describe('GET /products/all', () => {
	it.each([
		['?maxPrice=50', (product: { price: number }) => product.price <= 50],
		['?minPrice=50', (product: { price: number }) => product.price >= 50],
		[
			'?minPrice=20&maxPrice=60',
			(product: { price: number }) =>
				product.price >= 20 && product.price <= 60,
		],
	])('filters products by price %s', async (query, tests) => {
		await expectedProducts(query, tests)
	})

	it('returns nothing when minPrice is greater than maxPrice', async () => {
		const productsArray = await getTestProducts('?minPrice=60&maxPrice=20')
		expect(productsArray).toBeEmpty()
	})
})
