import type { Request, Response } from 'express'

import { Home } from '@/models'
import { productFilter } from '@/utils/productFilter'
import { tryCatch } from '@/utils/tryCatch'

export async function getProductswithQuery(
	req: Request<never, never, never, GetProduct>,
	res: Response<ProductWithID[] | { message: string }>
) {
	const productQuery = req.query
	const data: ProductWithID[] = await Home.fetchAll()

	const [filteredData, filterError] = tryCatch<ProductWithID[]>(() =>
		productFilter(data, productQuery)
	)

	if (filterError !== null) {
		res.status(400).json({ message: filterError.message })
		return null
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
	res: Response<ProductWithID | { message: string }>
) {
	const { id } = req.params
	const products = await Home.fetchAll()
	const data = products.find(item => item._id.toString() === id)

	if (!data) {
		res.status(404).json({ message: 'No product found matching that id' })
		return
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
