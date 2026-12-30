import type { Response } from 'express'

export function sendFormattedResponse(
	res: Response,
	jsonData: object,
	pageInfo: PageInfo
) {
	const defaultResponse = () =>
		res.status(406).json({
			message: 'Supported Formats: text/html, application/json',
		})

	const jsonResponse = () => res.json(jsonData)

	const htmlResponse =
		'path' in pageInfo ?
			() => res.render(pageInfo.path, pageInfo.data)
		:	() => res.redirect(pageInfo.redirect)

	res.format({
		json: () => jsonResponse(),
		html: () => htmlResponse(),
		default: () => defaultResponse(),
	})
}
