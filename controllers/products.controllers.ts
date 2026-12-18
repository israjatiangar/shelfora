import { type Product } from '@/data/products.db.ts'
import { Home } from '@/models'
import type { Request, Response } from 'express'

type ProductQuery = {
	category?: string
	inStock?: string
	minPrice?: string
	maxPrice?: string
}

export const getProducts = {
	byQuery: async (
		req: Request<{}, unknown, {}, ProductQuery>,
		res: Response<Product[] | { message: string }>
	) => {
		res.vary
		const { category, inStock, minPrice, maxPrice } = req.query
		let data: Product[] = await Home.fetchAll()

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
	byID: async (
		req: Request<{ id: string }>,
		res: Response<Product | { message: string }>
	) => {
		const { id } = req.params
		const products = await Home.fetchAll()
		const data = products.find(item => item._id.toString() === id)
		const related = products.filter(product =>
			product.category.some(
				category =>
					data?.category.includes(category) && product._id !== data._id
			)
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

		const newProduct = new Home(
			name,
			image_url,
			description,
			0,
			categories,
			price,
			inStock === 'on'
		)

		newProduct.save()

		// products.push(product)
		// console.log(products[products.length - 1])
		// console.log(product)

		res.format({
			json: () => res.json({ message: 'product successfully added' }),
			html: () => res.redirect('/products'),
		})
	},
}
