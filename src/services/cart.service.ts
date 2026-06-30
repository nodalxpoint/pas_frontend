// src/lib/services/cart.service.ts
import { requestAPI, getOrCreateGuestId } from '../lib/api-client';
import { CartItem } from '@/src/types/product';

export const cartService = {
  // 1. Fetch live operations state
  fetchCart: (): Promise<CartItem[]> => {
    const guestId = getOrCreateGuestId();
    return requestAPI<CartItem[]>(`/cart/${guestId}`);
  },

  // 2. Add dynamic service configuration asset
  addItem: (variantId: number, quantity: number = 1): Promise<string> => {
    const payload = {
      guestId: getOrCreateGuestId(),
      quantity: String(quantity),
      variantId: String(variantId)
    };
    return requestAPI<string>('/cart/addcart', {
      method: 'POST',
      body: JSON.stringify(payload)
    }, true);
  },

  // 3. Increment operation allocation
  incrementItem: (cartItemId: number): Promise<string> => {
    return requestAPI<string>(`/cart/item/${cartItemId}/increase`, {
      method: 'PUT'
    }, true);
  },

  // 4. Decrement configuration count
  decrementItem: (cartItemId: number): Promise<string> => {
    return requestAPI<string>(`/cart/item/${cartItemId}/decrease`, {
      method: 'PUT'
    }, true);
  },

  // 5. Explicit clear removal
  removeItem: (cartItemId: number): Promise<any> => {
    const guestId = getOrCreateGuestId();
    return requestAPI(`/cart/${guestId}/${cartItemId}`, {
      method: 'DELETE'
    });
  },

  // 6. Complete wipe sequence
  clearCart: (): Promise<any> => {
    const guestId = getOrCreateGuestId();
    return requestAPI(`/cart/${guestId}`, {
      method: 'DELETE'
    });
  }
};