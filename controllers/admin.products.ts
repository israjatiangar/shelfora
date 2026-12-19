import type { Request, Response } from 'express'

import { Home } from '@/models'

type reqProduct = {
	name: string
	price: number
	image_url: string
	description: string
	category: string
	inStock: string
}

export async function addProduct(
	req: Request<never, never, never, reqProduct>,
	res: Response
) {
	if (!req.body) return
	const product: reqProduct = req.body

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
