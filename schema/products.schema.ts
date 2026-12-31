import type { WithId } from 'mongodb'
import type { Prettify } from '@/types/global'
import z from 'zod'
import { number } from 'zod/v3'

export const zodProductSchema = z.object({
	_id: z.string().optional(),
	name: z.string().min(3).max(50),
	image_url: z.httpUrl(),
	description: z.string().min(10).max(500).optional(),
	category: z
		.string()
		.toLowerCase()
		.transform((val: string) =>
			val
				.split(',')
				.map(item => item.trim())
				.filter(Boolean)
		),
	price: z
		.union([z.number(), z.string().trim().min(1).transform(Number)])
		.pipe(z.number().min(0)),
	inStock: z.coerce.boolean(),
})

declare global {
	type ProductInput = z.input<typeof zodProductSchema>
	type ProductFields = Prettify<
		z.output<typeof zodProductSchema> & {
			rating: number
			createdAt: Date
			updatedAt: Date
		}
	>
	type Product = Prettify<WithId<Omit<ProductFields, '_id'>>>
}
