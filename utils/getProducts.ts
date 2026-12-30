import { ProductsModel } from '@/models/products.model'
import { productFilter } from './productFilter'

export const getProducts = {
	async all(filter: inputFilter): Promise<Product[]> {
		const products = ProductsModel.find().lean<Product[]>()
		const filteredProducts: Product[] = await productFilter(products, filter)
		return filteredProducts
	},
	async byId(id: string): Promise<Product | null> {
		const product: Product | null = await ProductsModel.findById(id).lean()
		return product
	},
	async related(id: string): Promise<Product[]> {
		const thisProduct = await this.byId(id)
		if (thisProduct === null) return []
		const relatedProducts = await ProductsModel.where('category')
			.in(thisProduct.category)
			.where('_id')
			.ne(thisProduct._id)
			.lean()
		return relatedProducts
	},
	async byCategory(): Promise<Record<string, Product[]>> {
		const productsByCategoryAgg = await ProductsModel.aggregate<{
			_id: string
			products: ProductWithID[]
		}>()
			.addFields({ groupName: '$category' })
			.unwind('groupName')
			.group({ _id: '$groupName', products: { $push: '$$ROOT' } })
			.project({ 'products.groupName': 0 })
			.limit(5)

		const productsByCategory: Record<string, Product[]> = Object.fromEntries(
			productsByCategoryAgg.map(cat => [cat._id, cat.products])
		)
		return productsByCategory
	},
}
