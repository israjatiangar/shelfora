import { describe, expect, it } from 'bun:test'

import { getProducts, names } from '@/tests/setup.test'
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
		const body = await getProducts(`?category=${cat}`)
		expect(body.length).toBeGreaterThan(0)
		const match = products.filter(product => product.category.includes(cat))
		expect(names(body)).toEqual(names(match))
	})

	it('returns empty for non-existent category', async () => {
		const rubbish = 'fuadskhbgetebwrkhebkhrfsbdf'
		const body = await getProducts(`?category=${rubbish}`)
		expect(body).toEqual([])
	})
	it('treats empty argument as no arguments', async () => {
		const all = await getProducts()
		const empty = await getProducts('?category=')
		expect(all.length).toEqual(empty.length)
	})
})
