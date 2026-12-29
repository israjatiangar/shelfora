import type { NextFunction, Request, Response } from 'express'

import { productFilter } from '@/utils/productFilter'
import { asyncTryCatch } from '@/utils/tryCatch'
import { FormatResponse } from '@/utils/FormatResponse'
import { ProductsModel } from '@/models/products.model'
import { CartModel } from '@/models/carts.model'

export async function getUserHome(
	_req: Request<never, never, never, never>,
	res: Response
) {
	// Use MongoDB aggregation to unwind categories and group products by category
	const productsByCategoryAgg = await ProductsModel.aggregate<{
		_id: string
		products: ProductWithID[]
	}>([
		{ $addFields: { groupName: '$category' } },
		{ $unwind: '$groupName' },
		{
			$group: {
				_id: '$groupName',
				products: { $push: '$$ROOT' },
			},
		},
		{ $unset: 'products.groupName' },
	]).limit(5)

	// Convert aggregation result to desired object shape
	const productsByCategory: Record<string, ProductWithID[]> = {}
	productsByCategoryAgg.forEach(cat => {
		productsByCategory[cat._id] = cat.products
	})

	const formatResponse = new FormatResponse(productsByCategory, {
		path: 'products',
		data: { title: 'Home', productsByCategory },
	})
	formatResponse.andSend(res)
}

export async function getProductswithQuery(
	req: Request<never, never, never, GetProduct>,
	res: Response<ProductWithID[] | { message: string }>,
	next: NextFunction
) {
	const productQuery = req.query
	const data = ProductsModel.find().lean()

	const [filteredData, filterError] = await asyncTryCatch<Product[]>(() =>
		productFilter(data, productQuery)
	)

	if (filterError !== null) {
		res.status(400).json({ message: filterError.message })
		return next()
	}

	const formatResponse = new FormatResponse(filteredData, {
		path: 'products/all',
		data: {
			title: 'Products List',
			products: filteredData,
			filter: productQuery,
		},
	})
	formatResponse.andSend(res)
}

export async function getProductDetails(
	req: Request<{ id: string }>,
	res: Response<ProductWithID | { message: string }>,
	next: NextFunction
) {
	const { id } = req.params
	const [product, productNotFound] = await asyncTryCatch<ProductWithID | null>(
		async () => await ProductsModel.findById(id).lean()
	)

	if (productNotFound !== null || !product) return next()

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
