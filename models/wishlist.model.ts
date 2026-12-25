import { Schema, Model, model, Types } from 'mongoose'

type WishList = {
	Wishlist: Types.ObjectId
}

const WishListSchema: Schema<WishList> = new Schema<WishList>({
	Wishlist: {
		type: Schema.Types.ObjectId,
		ref: 'ProductsModel',
		required: true,
	},
})

export const WishListModel: Model<WishList> = model<WishList>(
	'wishList',
	WishListSchema
)
