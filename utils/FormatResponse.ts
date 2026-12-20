import type { Response } from 'express'

export class FormatResponse {
	constructor(
		public jsonData: {},
		public render: Render
	) {}

	andSend = (res: Response) => {
		let viewhtml: () => ReturnType<typeof res.render | typeof res.redirect>
		const jsonData = this.jsonData
		const render = { ...this.render }

		if ('path' in render) {
			console.log(render.data)
			viewhtml = () => res.render(render.path, render.data)
		} else {
			viewhtml = () => res.redirect(render.redirect)
		}

		if (this.render !== null) {
			res.format({
				json: () => res.json(jsonData),
				html: () => viewhtml(),
				default: () =>
					res.status(406).json({
						message: 'Supported Formats: text/html, application/json',
					}),
			})
		}
	}
}
