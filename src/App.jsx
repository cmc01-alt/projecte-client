import { useState } from "react";
import './App.css'

import Header from "./components/header.jsx"
import Main from "./components/main.jsx"
import Footer from "./components/footer.jsx"

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("-1");

  return (
    <>
      <Header category={category} onCategory={setCategory} onSearch={setSearch} />
      <Main search={search} category={category} onCategory={setCategory} />
      <Footer />
    </>
  )
}
