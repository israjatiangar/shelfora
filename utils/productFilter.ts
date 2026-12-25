import { type Query } from 'mongoose'

export function productFilter(
	data: Query<ProductWithID[], ProductWithID>,
	{ inStock, category, minPrice, maxPrice }: GetProduct
): Query<ProductWithID[], ProductWithID> {
	if (category) {
		const categories = category.split(',')
		data.where('category').in(categories)
	}
	if (minPrice && !isNaN(Number(minPrice))) {
		data.where('price').gte(Number(minPrice))
	}
	if (maxPrice && !isNaN(Number(maxPrice))) {
		data.where('price').lte(Number(maxPrice))
	}
	if (inStock !== undefined) {
		if (inStock === 'true') data.where('inStock').equals(true)
		if (inStock === 'false') data.where('inStock').equals(false)
	}
	return data
}
