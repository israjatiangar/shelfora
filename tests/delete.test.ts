import { describe, expect, it } from 'bun:test'

import { ProductsModel } from '@/models/products.model'
import { BASE_URL } from '@/tests/setup.test'
import { testProduct } from '@/data/products.db'

describe('POST /admin/products/delete', () => {
	it('Properly deletes a product from the store', async () => {
		const ProductToDelete = await ProductsModel.findOne({
			name: testProduct?.name,
		}).lean()

		expect(ProductToDelete).not.toBeNull()

		const res = await fetch(`${BASE_URL.delete}`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ id: ProductToDelete?._id }),
		})
		expect(res.status).toBe(200)

		const refetchProduct = await fetch(`${BASE_URL.id}/${ProductToDelete?._id}`)
		expect(refetchProduct.status).toBe(404)
	})
})
