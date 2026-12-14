import { products, type Product } from '@/data/products'
import type { Request, Response } from 'express'

type ProductQuery = {
	category?: string
	inStock?: string
	minPrice?: string
	maxPrice?: string
}

export const getProducts = {
	byQuery: (
		req: Request<{}, unknown, {}, ProductQuery>,
		res: Response<Product[] | { message: string }>
	) => {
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
				res.status(400).json({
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
				.json({ message: 'No product found matching that parameter' })
		}

		res.format({
			json: () => res.json(data),
			html: () => res.render('products', { title: 'Products', data }),
			default: () =>
				res
					.status(406)
					.json({ message: 'Supported Formats: text/html, application/json' }),
		})
	},
	byID: (
		req: Request<{ id: string }>,
		res: Response<Product | { message: string }>
	) => {
		const { id } = req.params
		const data = products.find(item => item.id.toString() === id)
		const related = products.filter(product =>
			product.category.some(category => data?.category.includes(category))
		)

		if (!data) {
			res.status(404).json({ message: 'No product found matching that id' })
		}

		res.format({
			json: () => res.json(data),
			html: () =>
				res.render('products/id', {
					title: `${data?.name} Products`,
					data,
					related,
				}),
			default: () =>
				res
					.status(406)
					.json({ message: 'Supported Formats: text/html, application/json' }),
		})
	},
}
