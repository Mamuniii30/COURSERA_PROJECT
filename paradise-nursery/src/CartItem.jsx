import { useDispatch, useSelector } from "react-redux";
import { increaseQty, decreaseQty, removeFromCart } from "./CartSlice";
import { Link } from "react-router-dom";

export default function CartItem() {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  if (cart.length === 0) {
    return (
      <div>
        <h2>Your Cart is Empty</h2>
        <Link to="/plants">
          <button>Continue Shopping</button>
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h2>Shopping Cart</h2>

      {cart.map(item => (
        <div key={item.id} className="product">
          {/* Thumbnail */}
          <img
            src="https://via.placeholder.com/80"
            alt={item.name}
          />

          {/* Item Details */}
          <h4>{item.name}</h4>
          <p>Price: ₹{item.price}</p>
          <p>Quantity: {item.qty}</p>
          <p><strong>Item Total: ₹{item.price * item.qty}</strong></p>

          {/* Quantity Controls */}
          <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
          <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>

          {/* Delete */}
          <button onClick={() => dispatch(removeFromCart(item.id))}>
            Delete
          </button>
        </div>
      ))}

      {/* Cart Total */}
      <h3>Cart Total: ₹{total}</h3>

      {/* Actions */}
      <button onClick={() => alert("Coming Soon")}>Checkout</button>

      <Link to="/plants">
        <button>Continue Shopping</button>
      </Link>
    </div>
  );
}
