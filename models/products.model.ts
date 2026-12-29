import type { Prettify } from '@/types/global'

import { Model, Schema, model } from 'mongoose'
import { CartModel } from '@/models/carts.model'

const productsSchema = new Schema<Prettify<ProductSchema>>({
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
		min: 1,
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
		minLength: 10,
		maxLength: 500,
	},
	rating: { type: Number },
	createdAt: {
		type: Date,
		default: () => Date.now(),
		immutable: true,
	},
	updatedAt: {
		type: Date,
		default: () => Date.now(),
	},
})

productsSchema.pre('deleteOne', async function () {
	const productId = await this.getQuery()._id
	if (productId) await CartModel.deleteOne({ productId: productId })
})

export const ProductsModel: Model<ProductSchema> = model<ProductSchema>(
	'products',
	productsSchema
)
