import type { Request, Response } from 'express'

export function authLoginPage(_req: Request, res: Response) {
	res.render('auth/login', { title: 'Sign in | Shelfora' })
}

export function authLogin(req: Request, res: Response) {
	req.session.isLoggedIn = true
	res.redirect('/')
}

export function authLogout(req: Request, res: Response) {
	req.session.isLoggedIn = false
	res.redirect('/')
}
