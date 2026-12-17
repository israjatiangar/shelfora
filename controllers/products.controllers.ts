import { products, type Product } from '@/data/products.db'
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
		res.vary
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
			data = data.filter(product => product.price > Number(minPrice))
		}
		if (maxPrice) {
			data = data.filter(product => product.price < Number(maxPrice))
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
export const postProducts = {
	add: function (req: Request, res: Response) {
		console.log(req.body)
		if (!req.body) return
		const {
			name,
			price,
			image_url,
			description,
			category,
			inStock,
		}: {
			name: string
			price: number
			image_url: string
			description: string
			category: string
			inStock: string
		} = req.body
		if (name === '' || price <= 0 || Number.isNaN(price) || category === '')
			return
		const categories: Array<string> = category
			?.split(',')
			.map(item => item.toLowerCase().trim())
			.filter(item => item !== '')
		const product = {
			id: products.length + 1,
			name,
			image_url,
			description,
			rating: 0,
			category: categories,
			price,
			inStock: inStock === 'on',
		}
		products.push(product)
		console.log(products[products.length - 1])
		console.log(product)

		res.format({
			json: () => res.json({ message: 'product successfully added' }),
			html: () => res.redirect('/products'),
		})
	},
}
