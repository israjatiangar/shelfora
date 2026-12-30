import type { WithId } from 'mongodb'
import type { SessionData } from 'express-session'

type Prettify<T> = {
	[K in keyof T]: T[K]
} & {}

declare module 'express-session' {
	interface SessionData {
		isLoggedIn: boolean
	}
}

declare global {
	namespace Express {
		interface Request {
			isLoggedIn?: boolean
		}
	}

	type PostProduct = {
		id?: string
		name: string
		price: number
		image_url: string
		description: string
		category: string
		inStock: string
	}

	type GetProduct = {
		category?: string
		inStock?: string
		minPrice?: string
		maxPrice?: string
	}

	type Categories = {
		categories: string[]
	}

	type PageInfo =
		| {
				path: string
				data: {}
		  }
		| {
				redirect: string
		  }

	type ProductWithID = Prettify<WithId<Product>>
}
