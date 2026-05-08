import { useStore } from 'zustand'
import { cartStore } from '../stores/cartVanillaStore'

export function useCartStore(selector) {
  return useStore(cartStore, selector)
}
