function badQuery(msg: string) {
	throw new Error(msg)
}

export function productFilter(
	data: ProductWithID[],
	{ inStock, category, minPrice, maxPrice }: GetProduct
): ProductWithID[] {
	if (category !== undefined) {
		data = data.filter(product =>
			product.category.some(
				item => item.toLowerCase() === category.toLowerCase()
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

	if (minPrice !== undefined) {
		if (Number.isNaN(Number(minPrice)))
			badQuery('Error Parsing Instock Parameter')
		data = data.filter(product => product.price > Number(minPrice))
	}

	if (maxPrice !== undefined) {
		if (Number.isNaN(Number(maxPrice)))
			badQuery('Error Parsing Instock Parameter')
		data = data.filter(product => product.price < Number(maxPrice))
	}
	return data ?? []
}
