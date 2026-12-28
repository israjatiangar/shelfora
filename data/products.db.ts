export const products: Product[] = [
	{
		name: 'Wireless Mouse',
		image_url:
			'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=900&auto=format&fit=crop&q=85',
		description: 'Ergonomic wireless mouse with adjustable DPI.',
		rating: 4.5,
		category: ['electronics', 'accessories'],
		price: 24.99,
		inStock: true,
	},
	{
		name: 'Mechanical Keyboard',
		image_url:
			'https://images.unsplash.com/photo-1595225476474-87563907a212?w=900&auto=format&fit=crop&q=85',
		description: 'Hot-swappable mechanical keyboard with RGB lighting.',
		rating: 4.8,
		category: ['electronics', 'accessories'],
		price: 89.5,
		inStock: false,
	},
	{
		name: 'Stainless Steel Water Bottle',
		image_url:
			'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900&auto=format&fit=crop&q=85',
		description: 'Insulated 750ml bottle, keeps drinks cold for 24 hours.',
		rating: 4.2,
		category: ['home', 'outdoors'],
		price: 18,
		inStock: true,
	},
	{
		name: 'Running Shoes',
		image_url:
			'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&auto=format&fit=crop&q=85',
		description: 'Lightweight shoes with cushioned soles for daily runs.',
		rating: 3.9,
		category: ['clothing', 'sports'],
		price: 64.95,
		inStock: true,
	},
	{
		name: 'Desk Lamp',
		image_url:
			'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&auto=format&fit=crop&q=85',
		rating: 4.0,
		category: ['home', 'office'],
		price: 32.75,
		inStock: false,
	},
	{
		name: 'Yoga Mat',
		image_url:
			'https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=900&auto=format&fit=crop&q=85',
		description: 'Non-slip 6mm mat with carrying strap.',
		category: ['sports', 'fitness'],
		price: 27.4,
		inStock: true,
	},
	{
		name: 'Noise-Cancelling Headphones',
		image_url:
			'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=85',
		description: 'Over-ear Bluetooth headphones with 30-hour battery.',
		rating: 4.7,
		category: ['electronics', 'audio'],
		price: 149,
		inStock: true,
	},
	{
		name: 'Camping Backpack',
		image_url:
			'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&auto=format&fit=crop&q=85',
		description: 'Durable outdoor backpack for camping and hiking.',
		rating: 4.6,
		category: ['outdoors', 'travel'],
		price: 79.99,
		inStock: false,
	},
]

export const testProduct: PostProduct = {
	name: 'Ceramic Travel Mug',
	image_url: 'https://example.com/images/ceramic-travel-mug.jpg',
	description: 'A reusable ceramic-lined mug with a spill-resistant lid.',
	category: 'Kitchen, Drinkware',
	price: 24,
	inStock: 'true',
}
