type Result<T, E = Error> = [T, null] | [null, E]

export function tryCatch<T>(fn: () => T): Result<T> {
	try {
		const data = fn()
		return [data, null]
	} catch (err) {
		if (Error.isError(err)) return [null, err]
		else return [null, new Error(String(err))]
	}
}
