import { describe, expect, it } from 'bun:test'

import { getProducts, names } from '@/tests/setup.test'
import { products } from '@/data/products.db'

describe('GET /products/all', () => {
	// #region Check Boolean Value

	it.each([true, false])(
		'expects products match inStock = %s',
		async status => {
			const body = await getProducts(`?inStock=${status}`)
			const match = products.filter(item => item.inStock === status)
			expect(names(body)).toEqual(names(match))
		}
	)
	// #endregion
})
