import { useState } from "react";
import { useImmer } from "use-immer";
import './App.css'

import Header from "./components/header.jsx"
import Main from "./components/main.jsx"
import Footer from "./components/footer.jsx"

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("-1");
  const [cart, updateCart] = useImmer([]);
  const [cartOpen, setCartOpen] = useState(false);

  function addToCart(product) {
    updateCart(draft => {
      const item = draft.find(p => p.id == product.id);
      if (item) item.qty++;
      else draft.push({
        id: product.id,
        name: product.name,
        image: product.image,
        price: product.price * (1 - product.discount),
        qty: 1
      });
    });
    setCartOpen(true);
  }

  function changeQty(id, amount) {
    updateCart(draft => {
      const item = draft.find(p => p.id == id);
      item.qty += amount;
      if (item.qty == 0) draft.splice(draft.indexOf(item), 1);
    });
  }

  function removeFromCart(id) {
    updateCart(draft => {
      const index = draft.findIndex(p => p.id == id);
      draft.splice(index, 1);
    });
  }

  return (
    <>
      <Header
        category={category} onCategory={setCategory} onSearch={setSearch}
        cart={cart} cartOpen={cartOpen} onToggleCart={setCartOpen}
        onChangeQty={changeQty} onRemove={removeFromCart}
      />
      <Main search={search} category={category} onCategory={setCategory} onAddToCart={addToCart} />
      <Footer />
    </>
  )
}
