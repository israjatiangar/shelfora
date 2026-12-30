import { describe, expect, it } from 'bun:test'
import { getTestProducts, names } from '@/tests/setup'
import { products } from '@/data/products.db'

const Category = [
	'electronics',
	'outdoors',
	'sports',
	'audio',
	'travel',
	'fitness',
] as const

describe('GET /products/all', () => {
	it.each(Category)('return only %s products', async cat => {
		const body = await getTestProducts(`?category=${cat}`)
		expect(body.length).toBeGreaterThan(0)
		const match = products.filter(product => product.category.includes(cat))
		expect(names(body)).toEqual(names(match))
	})

	it('returns empty for non-existent category', async () => {
		const rubbish = 'fuadskhbgetebwrkhebkhrfsbdf'
		const body = await getTestProducts(`?category=${rubbish}`)
		expect(body).toEqual([])
	})
	it('treats empty argument as no arguments', async () => {
		const allProducts = await getTestProducts()
		const emptyCategory = await getTestProducts('?category=')
		expect(emptyCategory).toEqual(allProducts)
	})
})
