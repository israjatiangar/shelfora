import type { Prettify } from '@/types/global'

import { model, Schema, Model } from 'mongoose'

type UserSchema = {
	name: string
	username: string
	email: string
	mobileNo: Number
	password: string
	isAdmin: boolean
	createdAt: Date
}

const userSchema = new Schema<Prettify<UserSchema>>({
	name: {
		type: String,
		required: true,
	},
	username: {
		type: String,
		required: true,
		unique: true,
	},
	email: {
		type: String,
		lowercase: true,
		required: true,
	},
	mobileNo: {
		type: Number,
		minLength: 10,
		required: true,
	},
	password: {
		type: String,
		required: true,
	},
	isAdmin: {
		type: Boolean,
		required: true,
	},
	createdAt: {
		type: Date,
		default: () => Date.now(),
		immutable: true,
	},
})

export const userModel: Model<UserSchema> = model<UserSchema>(
	'users',
	userSchema
)
