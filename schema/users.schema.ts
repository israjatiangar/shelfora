import { z } from 'zod'

export const zodUserSchema = z.object({
	name: z.string(),
	username: z.string(),
	email: z.email(),
	mobileNo: z.number().min(10).max(10),
	password: z.string().min(8).max(24),
	isAdmin: z.boolean().default(false),
	createdAt: z.undefined().transform(() => new Date()),
})
declare global {
	type UserInput = z.input<typeof zodUserSchema>
	type User = z.output<typeof zodUserSchema>
}
