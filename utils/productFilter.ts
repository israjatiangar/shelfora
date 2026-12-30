import { zodFilterSchema } from '@/schema/filter.schema'
import { type Query } from 'mongoose'
import z from 'zod'



export function productFilter(
	data: Query<ProductWithID[], ProductWithID>,
	filter: inputFilter
): Query<ProductWithID[], ProductWithID> {
	const {
		category,
		minPrice,
		maxPrice,
		inStock,
	}: z.output<typeof zodFilterSchema> = zodFilterSchema.parse(filter)
	if (category) data.where('category').in(category)
	if (minPrice) data.where('price').gte(minPrice)
	if (maxPrice) data.where('price').lte(maxPrice)
	if (inStock) data.where('inStock').equals(inStock === 'true')

	return data
}
