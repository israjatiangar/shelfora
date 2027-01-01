import { redis } from 'bun'

const REDIS_EXPIRATION = 10 * 60
export async function useCache<T>(
	key: string,
	callbackfn: () => Promise<T>,
	ttl: number = REDIS_EXPIRATION
): Promise<T> {
	const cache = await redis.get(key)
	if (cache) return JSON.parse(cache) as T
	const data = await callbackfn()
	await redis.setex(key, ttl, JSON.stringify(data))
	return data
}
