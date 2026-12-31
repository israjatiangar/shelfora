import type { Prettify } from '@/types/global'

import { Model, Schema, model } from 'mongoose'
import { CartModel } from '@/models/carts.model'

const productsSchema = new Schema<Prettify<Product>>(
	{
		name: {
			type: String,
			required: true,
			minLength: 3,
			maxLength: 50,
		},
		image_url: {
			type: String,
			required: true,
		},
		price: {
			type: Number,
			min: 0,
			required: true,
		},
		category: {
			type: [String],
			required: true,
		},
		inStock: {
			type: Boolean,
			required: true,
		},
		description: {
			type: String,
			minLength: 20,
			maxLength: 500,
		},
		rating: { type: Number },
	},
	{ timestamps: true }
)

productsSchema.pre('deleteOne', async function () {
	const productId = (await this.getQuery()._id) as string
	if (productId) await CartModel.deleteOne({ productId: productId })
})

export const ProductsModel: Model<Product> = model<Product>(
	'products',
	productsSchema
)
