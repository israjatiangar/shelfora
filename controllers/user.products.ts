import type { Request, Response } from 'express'

import { type Product } from '@/data/products.db.ts'
import { Home } from '@/models'
import { productFilter } from '@/utils/productFilter'
import type { WithId } from 'mongodb'
import { tryCatch } from '@/utils/tryCatch'

type ProductQuery = {
	category?: string
	inStock?: string
	minPrice?: string
	maxPrice?: string
}

export async function getProductswithQuery(
	req: Request<never, never, never, ProductQuery>,
	res: Response<Product[] | { message: string }>
) {
	const { category, inStock, minPrice, maxPrice } = req.query
	const data: WithId<Product>[] = await Home.fetchAll()

	const [filteredData, filterError] = await tryCatch<WithId<Product>[]>(
		async () => productFilter(data, { inStock, category, minPrice, maxPrice })
	)

	if (filterError !== null) {
		res.status(400).json({ message: filterError.message })
		return
	}

	res.format({
		json: () => res.json(filteredData),
		html: () =>
			res.render('products', { title: 'Products', data: filteredData }),
		default: () =>
			res
				.status(406)
				.json({ message: 'Supported Formats: text/html, application/json' }),
	})
}

export async function getProductDetails(
	req: Request<{ id: string }>,
	res: Response<Product | { message: string }>
) {
	const { id } = req.params
	const products = await Home.fetchAll()
	const data = products.find(item => item._id.toString() === id)

	if (!data) {
		res.status(404).json({ message: 'No product found matching that id' })
	}

	const related = products.filter(product =>
		product.category.some(
			category => data?.category.includes(category) && product._id !== data._id
		)
	)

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
}
