import { products, type Product } from '@/data/products'
import type { Request, Response } from 'express'

type ProductQuery = {
	category?: string
	inStock?: string
	minPrice?: string
	maxPrice?: string
}

export const getProducts = {
	byQuery: (req: Request<{}, unknown, {}, ProductQuery>, res: Response) => {
		const { category, inStock, minPrice, maxPrice } = req.query
		let data: Product[] = products

		if (category !== undefined) {
			data = data.filter(product =>
				product.category.some(
					item => item.toLowerCase() === category?.toLowerCase()
				)
			)
		}
		if (inStock !== undefined) {
			if (inStock !== 'true' && inStock !== 'false') {
				res.status(400).send({
					message:
						'Invalid Argument: inStack Parameter can only be true or False',
				})
			}
			data = data.filter(
				product => product.inStock === Boolean(inStock === 'true')
			)
		}
		if (minPrice) {
			data = data.filter(product => product.price >= JSON.parse(minPrice))
		}
		if (maxPrice) {
			data = data.filter(product => product.price <= JSON.parse(maxPrice))
		}

		if (data.length <= 0) {
			res
				.status(404)
				.send({ message: 'No product found matching that parameter' })
			return
		}
		res.render('products', { title: 'Products', data })
	},
	byID: (
		req: Request<{ id: string }>,
		res: Response<Product | { message: string }>
	): void => {
		const { id } = req.params
		const data = products.find(item => item.id.toString() === id)

		if (!data) {
			res.status(404).send({ message: 'No product found matching that id' })
			return
		}

		res.send(data)
	},
}
