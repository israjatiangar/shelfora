import { describe, expect, it } from 'bun:test'
import { testProduct } from '@/data/testProduct.db'
import { ProductsModel } from '@/models/products.model'
import { BASE_URL } from '@/tests/setup'

describe('POST /admin/products/add', () => {
	it('Adds a Product to a DataBase Properly', async () => {
		const request = {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(testProduct),
		}
		const res: Response = await fetch(`${BASE_URL.add}`, request)
		expect(res.status).toBe(200)
		const addedProduct = await ProductsModel.findOne({
			name: testProduct.name,
		})
		expect(addedProduct).not.toBeNull()
	})
})

describe('POST /admin/products/delete', () => {
	it('Properly deletes a product from the store', async () => {
		const ProductToDelete = await ProductsModel.findOne({
			name: testProduct?.name,
		}).lean()

		expect(ProductToDelete).not.toBeNull()
		if (!ProductToDelete) throw Error('No Product to Delete')

		const request = {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ id: ProductToDelete?._id }),
		}

		const res: Response = await fetch(`${BASE_URL.delete}`, request)
		expect(res.status).toBe(200)

		const refetchProduct = await fetch(
			`${BASE_URL.id}/${ProductToDelete?._id.toString()}`
		)
		expect(refetchProduct.status).toBe(404)
	})
})
