export function repeat(n: number, fn: () => void) {
	if (!Number.isInteger(n) && n <= 0) {
		throw new Error(`n needs to be a positive integer, got ${n}`)
	}
	for (let i = 0; i < n; i++) {
		fn()
	}
}
