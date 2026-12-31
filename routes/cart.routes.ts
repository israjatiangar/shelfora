import { Router, type Request, type Response } from 'express'
import { ObjectId } from 'mongodb'
import { CartModel } from '@/models/carts.model'

export const cartRouter = Router()

cartRouter.post(
	'/add',
	async (
		req: Request<never, never, { productId: string }, never>,
		res: Response
	) => {
		const { productId } = req.body
		await CartModel.create({ productId: new ObjectId(productId) })
		res.redirect(`/products/${productId}`)
	}
)

cartRouter.post(
	'/delete',
	async (
		req: Request<never, never, { productId: string }, never>,
		res: Response
	) => {
		const { productId } = req.body
		await CartModel.deleteOne({ productId })
		res.redirect(`/products/${productId}`)
	}
)
