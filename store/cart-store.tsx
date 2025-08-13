'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { CartItem, Product } from '@/types'

interface CartStore {
  items: CartItem[]
  totalItems: number
  totalPrice: number
  isLoading: boolean
  
  // Actions
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  setLoading: (loading: boolean) => void
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      totalItems: 0,
      totalPrice: 0,
      isLoading: false,

      addItem: (product: Product, quantity: number = 1) => {
        set((state) => {
          const existingItem = state.items.find(item => item.productId === product.id)
          
          if (existingItem) {
            // Update existing item quantity
            const updatedItems = state.items.map(item =>
              item.productId === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
            
            const totalItems = updatedItems.reduce((sum, item) => sum + item.quantity, 0)
            const totalPrice = updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
            
            return {
              items: updatedItems,
              totalItems,
              totalPrice,
            }
          } else {
            // Add new item
            const newItem: CartItem = {
                id: `${product.id}-${Date.now()}`,
                userId: '', // Will be set when user is logged in
                productId: product.id,
                quantity,
                price: product.salePrice ?? product.price,
                product,
                createdAt: new Date(),
                updatedAt: new Date(),
            }
            
            const updatedItems = [...state.items, newItem]
            const totalItems = updatedItems.reduce((sum, item) => sum + item.quantity, 0)
            const totalPrice = updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
            
            return {
                items: updatedItems,
                totalItems,
                totalPrice,
            }
          }
        })
      },

      removeItem: (productId: string) => {
        set((state) => {
          const updatedItems = state.items.filter(item => item.productId !== productId)
          const totalItems = updatedItems.reduce((sum, item) => sum + item.quantity, 0)
          const totalPrice = updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
          
          return {
            items: updatedItems,
            totalItems,
            totalPrice,
          }
        })
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }

        set((state) => {
          const updatedItems = state.items.map(item =>
            item.productId === productId
              ? { ...item, quantity, updatedAt: new Date() }
              : item
          )
          
          const totalItems = updatedItems.reduce((sum, item) => sum + item.quantity, 0)
          const totalPrice = updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
          
          return {
            items: updatedItems,
            totalItems,
            totalPrice,
          }
        })
      },

      clearCart: () => {
        set({
          items: [],
          totalItems: 0,
          totalPrice: 0,
        })
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading })
      },
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ items: state.items }),
    }
  )
)

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>
} 