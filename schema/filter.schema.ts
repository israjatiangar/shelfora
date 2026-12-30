import z from 'zod'

function parseCategory(value?: string): string[] | undefined {
	if (!value) return undefined
	const items = value
		.split(',')
		.map(item => item.trim())
		.filter(Boolean)
	return items
}

const price = z.string().optional().transform(Number).optional()
export const zodFilterSchema = z.object({
	category: z.string().toLowerCase().optional().transform(parseCategory),
	minPrice: price,
	maxPrice: price,
	inStock: z.enum(['true', 'false']).optional(),
})
declare global {
	export type inputFilter = z.input<typeof zodFilterSchema>
}
