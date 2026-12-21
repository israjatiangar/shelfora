import type { Request, Response } from "express"

import { Home } from "@/models"
import { productFilter } from "@/utils/productFilter"
import { tryCatch } from "@/utils/tryCatch"
import { FormatResponse } from "@/utils/FormatResponse"

export async function getUserHome(
	_req: Request<never, never, never, never>,
	res: Response
) {
	const allProducts: ProductWithID[] = await Home.fetchAll()
	const productsByCategory: Record<string, ProductWithID[]> = {}

	allProducts.map(item => {
		item.category.map(category => {
			;(productsByCategory[category] ??= []).push(item)
		})
	})

	const formatResponse = new FormatResponse(productsByCategory, {
		path: "products",
		data: { title: "Home", productsByCategory }
	})
	formatResponse.andSend(res)
}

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

	const formatResponse = new FormatResponse(filteredData, {
		path: "products/all",
		data: {
			title: "Products List",
			products: filteredData,
			filter: productQuery
		}
	})
	formatResponse.andSend(res)
}

export async function getProductDetails(
	req: Request<{ id: string }>,
	res: Response<ProductWithID | { message: string }>
) {
	const { id } = req.params
	const fetchedProducts = await Home.fetchAll()
	const filteredProducts = fetchedProducts.find(
		item => item._id.toString() === id
	)

	if (!filteredProducts) {
		res.status(404).json({ message: "No product found matching that id" })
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
		path: "products/id",
		data: {
			title: `${filteredProducts?.name} Products`,
			products: filteredProducts,
			related
		}
	})
	formatResponse.andSend(res)
}
