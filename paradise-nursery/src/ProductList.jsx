import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./CartSlice";

const plants = [
  { id: 1, name: "Rose", price: 100, category: "Flower" },
  { id: 2, name: "Lily", price: 120, category: "Flower" },
  { id: 3, name: "Tulip", price: 150, category: "Flower" },
  { id: 4, name: "Money Plant", price: 90, category: "Indoor" },
  { id: 5, name: "Snake Plant", price: 180, category: "Indoor" },
  { id: 6, name: "Palm", price: 200, category: "Indoor" },
  { id: 7, name: "Aloe Vera", price: 130, category: "Medicinal" },
  { id: 8, name: "Tulsi", price: 110, category: "Medicinal" },
  { id: 9, name: "Mint", price: 80, category: "Medicinal" },
];

export default function ProductList() {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  return (
    <div>
      <h2>Our Plants</h2>

      {["Flower", "Indoor", "Medicinal"].map(cat => (
        <div key={cat}>
          <h3>{cat}</h3>
          {plants.filter(p => p.category === cat).map(p => {
            const added = cart.find(i => i.id === p.id);
            return (
              <div key={p.id} className="product">
                <h4>{p.name}</h4>
                <p>₹{p.price}</p>
                <button
                  disabled={added}
                  onClick={() => dispatch(addToCart(p))}
                >
                  {added ? "Added" : "Add to Cart"}
                </button>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
