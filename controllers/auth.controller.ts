import type { Request, Response } from 'express'

export function authLoginPage(_req: Request, res: Response) {
	res.render('auth/login', { title: 'Sign in | Shelfora' })
}

export function authLogin(_req: Request, res: Response) {
	res.cookie('isLoggedIn', true)
	res.redirect('/')
}

export function authLogout(_req: Request, res: Response) {
	res.clearCookie('isLoggedIn')
	res.redirect('/')
}
