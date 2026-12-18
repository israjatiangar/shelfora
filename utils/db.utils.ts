import { Db, MongoClient } from 'mongodb'

let database: Db

export async function connect(fn: () => void) {
	const uri = process.env.MONGODB_URI
	if (uri === undefined) throw Error('MongoDB_URI env variable not set')
	const client = new MongoClient(uri)
	try {
		database = client.db('shelfora')
		client.connect()
		fn()
	} catch (err) {
		console.error('Failed to connect to MongoDB:', err)
	}
}

export async function getDB() {
	if (database === undefined) {
		throw new Error(`Couldn't find MongoDB`)
	}
	return database
}
