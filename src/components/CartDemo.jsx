import React from 'react'
import Section from './Section'
import { useCartStore } from '../hooks/useCartStore'
import { cartStore } from '../stores/cartVanillaStore'

const products = [
  { id: 1, name: 'React Book', price: 499 },
  { id: 2, name: 'Zustand Course', price: 999 },
  { id: 3, name: 'Interview Notes', price: 299 },
]

export default function CartDemo() {
  const items = useCartStore((state) => state.items)
  const addItem = useCartStore((state) => state.addItem)
  const removeItem = useCartStore((state) => state.removeItem)
  const clearCart = useCartStore((state) => state.clearCart)
  const total = cartStore.getState().getTotal()

  return (
    <Section
      title="6. Vanilla Store: createStore + useStore"
      description="A store can exist outside React. Then React components can consume it using useStore()."
    >
      <div className="card">
        <div className="grid two">
          <div>
            <h3>Products</h3>
            {products.map((product) => (
              <div className="line-item" key={product.id}>
                <span>{product.name} — ₹{product.price}</span>
                <button onClick={() => addItem(product)}>Add</button>
              </div>
            ))}
          </div>
          <div>
            <h3>Cart</h3>
            {items.length === 0 ? <p>Cart is empty.</p> : null}
            {items.map((item) => (
              <div className="line-item" key={item.id}>
                <span>{item.name} × {item.quantity}</span>
                <button className="link" onClick={() => removeItem(item.id)}>Remove</button>
              </div>
            ))}
            <p className="value">Total: ₹{total}</p>
            <button className="secondary" onClick={clearCart}>Clear cart</button>
          </div>
        </div>
        <pre>{`const cartStore = createStore(...); useStore(cartStore, selector)`}</pre>
      </div>
    </Section>
  )
}
