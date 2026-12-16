import "./App.css";
import ProductList from "./components/productList";
import Cart from "./components/cart/index";

function App() {
  return (
    <main className="shop">
      <h1 className="shop_title">Online Store</h1>
      <div className="shop_content">
        <ProductList />
        <Cart />
      </div>
    </main>
  );
}

export default App;
