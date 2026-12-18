import { MaxKey, type WithId } from 'mongodb'

import type { Product } from '@/data/products.db'

function badQuery(msg: string) {
	throw new Error(msg)
}

export function productFilter(
	data: WithId<Product>[],
	{
		inStock,
		category,
		minPrice,
		maxPrice,
	}: {
		inStock?: string
		category?: string
		minPrice?: string
		maxPrice?: string
	}
): WithId<Product>[] {
	if (category !== undefined) {
		data = data.filter(product =>
			product.category.some(
				item => item.toLowerCase() === category?.toLowerCase()
			)
		)
	}

	if (inStock !== undefined) {
		if (inStock !== 'true' && inStock !== 'false')
			badQuery('Error Parsing Instock Parameter')
		data = data.filter(
			product => product.inStock === Boolean(inStock === 'true')
		)
	}

	if (minPrice) {
		if (Number.isNaN(Number(minPrice)))
			badQuery('Error Parsing Instock Parameter')
		data = data.filter(product => product.price > Number(minPrice))
	}

	if (maxPrice) {
		if (Number.isNaN(Number(maxPrice)))
			badQuery('Error Parsing Instock Parameter')
		data = data.filter(product => product.price < Number(maxPrice))
	}
	return data ?? []
}
