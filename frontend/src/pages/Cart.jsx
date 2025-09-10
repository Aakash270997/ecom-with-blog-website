import { useState } from "react";

export default function Cart() {
  const [cart, setCart] = useState([]);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Shopping Cart</h1>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item, index) => (
          <div key={index} className="p-4 border-b">
            {item.name} - ${item.price}
          </div>
        ))
      )}
    </div>
  );
}
