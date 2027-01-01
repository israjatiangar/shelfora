import type { Request, Response } from 'express'

import { redis } from 'bun'
import { sendFormattedResponse } from '@/utils/sendFormattedResponse'
import { ProductsModel } from '@/models/products.model'
import { zodProductSchema } from '@/schema/products.schema'

export async function deleteProduct(
	req: Request<never, never, { id: string }, never>,
	res: Response<{ message: string }>
) {
	const id = req.body.id
	redis.del(`products:id_${id}`)
	await ProductsModel.deleteOne({ _id: id })
	res.redirect('/admin/products')
}

// #region AddProducts
export function getAddProducts(_req: Request, res: Response) {
	const edit = false
	res.render('admin/form', { title: 'Add Products', edit })
}

export async function postAddProduct(
	req: Request<never, never, ProductInput, never>,
	res: Response
) {
	const product = zodProductSchema.parse(req.body)
	const productModel = new ProductsModel(product)
	const reqBodyHasId = (req.body._id ?? null) !== null
	if (reqBodyHasId) await productModel.updateOne(product)
	else await productModel.save()

	const jsonResponse = { message: 'product successfully added' }
	const PageRedirect = { redirect: '/admin/products' }

	sendFormattedResponse(res, jsonResponse, PageRedirect)
}
// #endregion

// #region Edit Products
export async function postUpdateProducts(
	req: Request<never, never, { _id: string; edit: string }, never>,
	res: Response
) {
	const id = req.body._id
	const edit = req.body.edit
	const fetchedProduct = await ProductsModel.findById(id)
	if (!fetchedProduct) return

	const jsonResponse = { message: 'product updated successfully' }
	const pageInfo = {
		path: 'admin/form',
		data: {
			title: `Edit ${fetchedProduct.name}`,
			products: fetchedProduct,
			edit,
		},
	}
	sendFormattedResponse(res, jsonResponse, pageInfo)
}
// #endregion
