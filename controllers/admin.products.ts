import type { Request, Response } from 'express'

import { Home } from '@/models'
import { tryCatch } from '@/utils/tryCatch'
import { productFilter } from '@/utils/productFilter'
import { FormatResponse } from '@/utils/FormatResponse'

export function deleteProduct(
	req: Request<never, never, { id: string }, never>,
	res: Response<{ message: string }>
) {
	const id = req.body.id

	const [_, err] = tryCatch(async () => Home.delete(id))
	if (err) {
		res.json({ message: 'Error While Deleting data' })
	} else res.redirect('/admin/products')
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

	const formatResponse = new FormatResponse(filteredData, {
		path: 'products/admin',
		data: { title: 'Products', products: filteredData, filter: productQuery },
	})
	formatResponse.andSend(res)
}

// #region AddProducts
export function getAddProducts(_req: Request, res: Response) {
	const edit = false
	res.render('products/admin/form', { title: 'Add Products', edit })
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
		product.inStock === 'on',
		product.id
	)
	await newProduct.save()

	const formatResponse = new FormatResponse(
		{ message: 'product successfully added' },
		{ redirect: '/admin/products' }
	)

	formatResponse.andSend(res)
}
// #endregion

// #region Edit Products
export async function postUpdateProducts(
	req: Request<never, never, { id: string; edit: string }, never>,
	res: Response
) {
	const id = req.body.id
	const edit = req.body.edit
	const fetchedProduct = await Home.fetchById(String(id))
	if (!fetchedProduct) return

	res.render('products/admin/form', {
		title: `Edit ${fetchedProduct.name}`,
		products: fetchedProduct,
		edit,
	})
}
// #endregion

export async function getAdminProductDetails(
	req: Request<{ id: string }>,
	res: Response<ProductWithID | { message: string }>
) {
	const { id } = req.params
	const fetchedProducts = await Home.fetchAll()
	const filteredProducts = fetchedProducts.find(
		item => item._id.toString() === id
	)

	if (!filteredProducts) {
		res.status(404).json({ message: 'No product found matching that id' })
		return
	}

	const related = fetchedProducts.filter(product =>
		product.category.some(
			category =>
				filteredProducts?.category.includes(category) &&
				product._id !== filteredProducts._id
		)
	)

	const formatResponse = new FormatResponse(filteredProducts, {
		path: 'products/admin/id',
		data: {
			title: `${filteredProducts?.name} Products`,
			products: filteredProducts,
			related,
		},
	})
	formatResponse.andSend(res)
}
