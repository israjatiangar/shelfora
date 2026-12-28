import { describe, expect, it } from 'bun:test'

import { testProduct } from '@/data/products.db'
import { ProductsModel } from '@/models/products.model'
import { BASE_URL } from './setup.test'

describe('POST /admin/products/add', () => {
	it('Adds a Product to a DataBase Properly', async () => {
		const res = await fetch(`${BASE_URL.add}`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(testProduct),
		})
		expect(res.status).toBe(200)
		const addedProduct = await ProductsModel.findOne({
			name: testProduct.name,
		})
		expect(addedProduct).not.toBeNull()
	})
})
