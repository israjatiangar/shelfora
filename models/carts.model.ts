import { Schema, Model, model, Types } from 'mongoose'

type Cart = {
	productId: Types.ObjectId
}

const CartSchema: Schema<Cart> = new Schema<Cart>({
	productId: {
		type: Schema.Types.ObjectId,
		ref: 'ProductsModel',
		required: true,
		unique: true,
	},
})

export const CartModel: Model<Cart> = model<Cart>('cart', CartSchema)
