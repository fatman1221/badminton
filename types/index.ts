export interface Product {
	id: string
	name: string
	price: number
	salePrice?: number | null
	image?: string
	brand?: string
	rating?: number
	reviewCount?: number
}

export interface CartItem {
	id: string
	userId: string
	productId: string
	quantity: number
	price: number
	product: Product
	createdAt: Date
	updatedAt: Date
} 