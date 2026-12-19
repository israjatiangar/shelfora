type Result<T, E = Error> = [T, null] | [null, E]

export async function tryCatch<T>(fn: () => Promise<T>): Promise<Result<T>> {
	try {
		const data = await fn()
		return [data, null]
	} catch (err) {
		if (Error.isError(err)) return [null, err]
		else return [null, new Error(String(err))]
	}
}
