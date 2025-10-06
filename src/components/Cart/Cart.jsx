import React from "react";
import "./Cart.css";
import CartItem from "../CartItem/cartItem";
function Cart({ cart, addToCart, removeFromCart }) {
  console.log(cart);
  return (
    <section className="cart">
      <h2>Cart</h2>
      <ul>
        {cart.map((plant) => (
          <CartItem
            item={plant}
            key={plant.id}
            addToCart={addToCart}
            removeFromCart={removeFromCart}
          />
        ))}
      </ul>
    </section>
  );
}

export default Cart;
