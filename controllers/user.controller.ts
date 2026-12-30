import type { NextFunction, Request, Response } from 'express'
import { sendFormattedResponse } from '@/utils/sendFormattedResponse'
import { CartModel } from '@/models/carts.model'
import { getProducts } from '@/utils/getProducts'

export async function getUserHome(
	_req: Request<never, never, never, never>,
	res: Response
) {
	// Use MongoDB aggregation to unwind categories and group products by category
	const productsByCategory = await getProducts.byCategory()
	const pageInfo = {
		path: 'products',
		data: { title: 'Home', productsByCategory },
	}
	sendFormattedResponse(res, productsByCategory, pageInfo)
}

export async function getFilteredProducts(req: Request, res: Response) {
	const filter = req.query
	const filteredProducts: Product[] = await getProducts.all(filter)
	const pageInfo = {
		path: 'products/all',
		data: { title: 'Products', products: filteredProducts, filter: filter },
	}
	sendFormattedResponse(res, filteredProducts, pageInfo)
}

export async function getProductDetails(
	req: Request<{ id: string }>,
	res: Response<Product[] | { message: string }>,
	next: NextFunction
) {
	const { id } = req.params
	const product: Product | null = await getProducts.byId(req.params.id)
	if (!product) return next()
	const isInCart = (await CartModel.exists({ productId: id })) !== null
	const relatedProducts = await getProducts.related(id)

	const pageInfo = {
		path: 'products/id',
		data: {
			title: `${product?.name} at Shelfora`,
			products: product,
			related: relatedProducts,
			isInCart,
		},
	}
	sendFormattedResponse(res, product, pageInfo)
}
