import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useSelector } from "react-redux";
import ProductList from "./ProductList";
import CartItem from "./CartItem";

export default function App() {
  const count = useSelector(state => state.cart.items.length);

  return (
    <>
      <nav className="navbar">
        <h2>Paradise Nursery</h2>
        <div>
          <Link to="/">Home</Link>
          <Link to="/plants">Plants</Link>
          <Link to="/cart">🛒 {count}</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={
          <div className="landing">
            <h1>Welcome to Paradise Nursery</h1>
            <Link to="/plants">
              <button>Get Started</button>
            </Link>
          </div>
        } />

        <Route path="/plants" element={<ProductList />} />
        <Route path="/cart" element={<CartItem />} />
      </Routes>
    </>
  );
}
