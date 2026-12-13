export type Product = {
	id: number
	name: string
	image_url?: string
	description?: string
	rating?: number
	category: string[]
	price: number
	inStock: boolean
}

export const products: Product[] = [
	{
		id: 1,
		name: 'Wireless Mouse',
		image_url: 'https://example.com/images/wireless-mouse.jpg',
		description: 'Ergonomic wireless mouse with adjustable DPI.',
		rating: 4.5,
		category: ['electronics', 'accessories'],
		price: 24.99,
		inStock: true,
	},
	{
		id: 2,
		name: 'Mechanical Keyboard',
		image_url: 'https://example.com/images/keyboard.jpg',
		description: 'Hot-swappable mechanical keyboard with RGB lighting.',
		rating: 4.8,
		category: ['electronics', 'accessories'],
		price: 89.5,
		inStock: false,
	},
	{
		id: 3,
		name: 'Stainless Steel Water Bottle',
		image_url: 'https://example.com/images/water-bottle.jpg',
		description: 'Insulated 750ml bottle, keeps drinks cold for 24 hours.',
		rating: 4.2,
		category: ['home', 'outdoors'],
		price: 18,
		inStock: true,
	},
	{
		id: 4,
		name: 'Running Shoes',
		description: 'Lightweight shoes with cushioned soles for daily runs.',
		rating: 3.9,
		category: ['clothing', 'sports'],
		price: 64.95,
		inStock: true,
	},
	{
		id: 5,
		name: 'Desk Lamp',
		image_url: 'https://example.com/images/desk-lamp.jpg',
		rating: 4.0,
		category: ['home', 'office'],
		price: 32.75,
		inStock: false,
	},
	{
		id: 6,
		name: 'Yoga Mat',
		image_url: 'https://example.com/images/yoga-mat.jpg',
		description: 'Non-slip 6mm mat with carrying strap.',
		category: ['sports', 'fitness'],
		price: 27.4,
		inStock: true,
	},
	{
		id: 7,
		name: 'Noise-Cancelling Headphones',
		image_url: 'https://example.com/images/headphones.jpg',
		description: 'Over-ear Bluetooth headphones with 30-hour battery.',
		rating: 4.7,
		category: ['electronics', 'audio'],
		price: 149,
		inStock: true,
	},
	{
		id: 8,
		name: 'Camping Backpack',
		category: [],
		price: 79.99,
		inStock: false,
	},
]
