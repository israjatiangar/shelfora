import type { Product } from '@/data/products.db'
import { getDB } from '@/utils/db.utils'
import { ObjectId, type WithId } from 'mongodb'

export class Home {
	_id?: ObjectId
	constructor(
		public name: string,
		public image_url: string,
		public description: string,
		public rating: number,
		public category: string[],
		public price: number,
		public inStock: boolean,
		_id: string | null = null
	) {
		if (_id !== null) {
			this._id = new ObjectId(_id)
		}
	}

	async save() {
		const db = await getDB()
		return db.collection('products').insertOne(this)
	}

	static async fetchAll() {
		const db = await getDB()
		return db.collection('products').find().toArray() as Promise<
			WithId<Product>[]
		>
	}
}
