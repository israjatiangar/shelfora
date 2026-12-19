import type { Request, Response } from 'express'

import { Home } from '@/models'
import { tryCatch } from '@/utils/tryCatch'
import { productFilter } from '@/utils/productFilter'

export function getAddProducts(_req: Request, res: Response) {
	res.render('products/admin/add')
}

export function deleteProduct(
	req: Request<never, never, { id: string }, never>,
	res: Response<{ message: string }>
) {
	const id = req.body.id

	const [_, err] = tryCatch(async () => Home.delete(id))
	if (err) {
		res.json({ message: 'Error While Deleting data' })
	} else res.redirect('/products/admin')
}

export async function getAdmin(req: Request, res: Response) {
	const productQuery = req.query
	const data: ProductWithID[] = await Home.fetchAll()

	const [filteredData, filterError] = tryCatch<ProductWithID[]>(() =>
		productFilter(data, productQuery)
	)

	if (filterError !== null) {
		res.status(400).json({ message: filterError.message })
		return
	}

	res.format({
		json: () => res.json(filteredData),
		html: () =>
			res.render('products/admin', { title: 'Products', data: filteredData }),
		default: () =>
			res
				.status(406)
				.json({ message: 'Supported Formats: text/html, application/json' }),
	})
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

	const newProduct = new Home(
		product.name,
		product.image_url,
		product.description,
		0,
		categories,
		product.price,
		product.inStock === 'on'
	)

	await newProduct.save()

	res.format({
		json: () => res.json({ message: 'product successfully added' }),
		html: () => res.redirect('/products'),
	})
}
