import { describe, expect, it } from 'bun:test'
import { getTestProducts, names } from '@/tests/setup'
import { products } from '@/data/products.db'

describe('GET /products/all', () => {
	it.each([true, false])(
		'expects products match inStock = %s',
		async status => {
			const product = await getTestProducts(`?inStock=${status}`)
			const match = products.filter(item => item.inStock === status)
			expect(names(product)).toEqual(names(match))
		}
	)
})
