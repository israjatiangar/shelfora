import { getDB } from '@/utils/db.utils'
import { ObjectId } from 'mongodb'

export class products {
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
		const database = await getDB()
		return database.collection('products').insertOne(this)
	}
}
