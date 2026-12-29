import type { Request, Response } from 'express'

import { asyncTryCatch } from '@/utils/tryCatch'
import { productFilter } from '@/utils/productFilter'
import { FormatResponse } from '@/utils/FormatResponse'
import { ProductsModel } from '@/models/products.model'
import { CartModel } from '@/models/carts.model'

export async function deleteProduct(
	req: Request<never, never, { id: string }, never>,
	res: Response<{ message: string }>
) {
	const id = req.body.id

	const [, deletionError] = await asyncTryCatch(
		async () => await ProductsModel.deleteOne({ _id: id })
	)

	if (deletionError) {
		res.json({ message: 'Error While Deleting data' })
	}

	res.redirect('/admin/products')
}

export async function getAdmin(req: Request, res: Response) {
	const productQuery = req.query
	const data = ProductsModel.find().lean<ProductWithID[]>()

	const [filteredData, filterError] = await asyncTryCatch<Product[]>(() =>
		productFilter(data, productQuery)
	)

	if (filterError !== null) {
		res.status(400).json({ message: `Error while filtering Data` })
		return
	}

	const formatResponse = new FormatResponse(filteredData, {
		path: 'products/all',
		data: { title: 'Products', products: filteredData, filter: productQuery },
	})
	formatResponse.andSend(res)
}

// #region AddProducts
export function getAddProducts(_req: Request, res: Response) {
	const edit = false
	res.render('products/admin/form', { title: 'Add Products', edit })
}

export async function postAddProduct(
	req: Request<never, never, never, PostProduct>,
	res: Response
) {
	if (!req.body) return
	const product: PostProduct = req.body

	if (
		product.name === '' ||
		product.price <= 0 ||
		Number.isNaN(product.price) ||
		product.category === ''
	) {
		return
	}

	const categories: Array<string> = product.category
		?.split(',')
		.map(item => item.toLowerCase().trim())
		.filter(item => item !== '')

	await ProductsModel.create({
		name: product.name,
		image_url: product.image_url,
		description: product.description,
		category: categories,
		price: product.price,
		inStock: product.inStock === 'true',
	})

	const formatResponse = new FormatResponse(
		{ message: 'product successfully added' },
		{ redirect: '/admin/products' }
	)

	formatResponse.andSend(res)
}
// #endregion

// #region Edit Products
export async function postUpdateProducts(
	req: Request<never, never, { id: string; edit: string }, never>,
	res: Response
) {
	const id = req.body.id
	const edit = req.body.edit
	const fetchedProduct = await ProductsModel.findById(id)
	if (!fetchedProduct) return

	const formatResponse = new FormatResponse(
		{ message: 'product updated successfully' },
		{
			path: 'products/admin/form',
			data: {
				title: `Edit ${fetchedProduct.name}`,
				products: fetchedProduct,
				edit,
			},
		}
	)

	formatResponse.andSend(res)
}
// #endregion

export async function getAdminProductDetails(
	req: Request<{ id: string }>,
	res: Response<ProductWithID | { message: string }>
) {
	const { id } = req.params
	const product = await ProductsModel.findById(id).lean()

	if (!product) {
		res.status(404).json({ message: 'No product found matching that id' })
		return
	}
	const isInCart = (await CartModel.exists({ productId: id })) !== null

	const related = await ProductsModel.where('category')
		.in(product.category)
		.where('_id')
		.ne(product._id)
		.lean()

	const formatResponse = new FormatResponse(product, {
		path: 'products/id',
		data: {
			title: `${product?.name} at Shelfora`,
			products: product,
			related,
			isInCart,
		},
	})
	formatResponse.andSend(res)
}
