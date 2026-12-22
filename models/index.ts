import { getDB } from '@/utils/db.utils'
import { Collection, ObjectId } from 'mongodb'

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
		const db = getDB()
		const id = this._id
		if (id) {
			return db
				.collection('products')
				.updateOne({ _id: new ObjectId(id) }, { $set: { ...this } })
		}
		return db.collection('products').insertOne(this)
	}

	static async fetchAll(): Promise<ProductWithID[]> {
		const db = getDB()
		return (await db.collection('products').find().toArray()) as ProductWithID[]
	}
	static async fetchById(id: string): Promise<ProductWithID | null> {
		const db = getDB()
		return await db
			.collection<ProductWithID>('products')
			.findOne({ _id: new ObjectId(id) })
	}
	static async delete(id: string) {
		const db = getDB()
		await db.collection('products').deleteOne({ _id: new ObjectId(id) })
	}
}
