import { describe, expect, it } from 'bun:test'
import { products } from '@/data/products.db'
import { getProducts, names } from '@/tests/setup.test'

async function expectedProducts(
	query: string,
	filterLogic: (item: Product) => boolean
) {
	const match = products.filter(filterLogic)
	expect(match.length).toBeGreaterThan(0)
	expect(match.length).toBeLessThan(products.length)

	const body = await getProducts(query)
	expect(names(body)).toEqual(names(match))
}

describe('GET /products', () => {
	it('expects Price below 50', async () => {
		await expectedProducts('?maxPrice=50', (item: Product) => item.price <= 50)
	})

	it('expects Price above 50', async () => {
		await expectedProducts('?minPrice=50', (item: Product) => item.price >= 50)
	})

	it('expects Price above 20 and below 60', async () => {
		await expectedProducts(
			'?minPrice=20&maxPrice=60',
			(item: Product) => item.price >= 20 && item.price <= 60
		)
	})

	it('returns nothing when minPrice is greater than maxPrice', async () => {
		const body = await getProducts('?minPrice=60&maxPrice=20')
		expect(body.length).toEqual(0)
	})
})
