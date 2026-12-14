import { useState } from "react";
import Cart from "./cart.jsx";

export default function Header({ category, onCategory, onSearch, cart, cartOpen, onToggleCart, onChangeQty, onRemove }) {
    const [text, setText] = useState("");
    const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

    function handleSubmit(e) {
        e.preventDefault();
        onSearch(text);
    }

    return (
        <header>
            <nav>
                <a href="#"><img src="./images/logo-llm.png" alt="PcComponentes" className="logo" /></a>

                <form className="barra-busqueda" onSubmit={handleSubmit}>
                    <select className="catalogo" value={category} onChange={(e) => onCategory(e.target.value)}>
                        <option value="-1">Todo el catálogo</option>
                        <option value="Componentes">Componentes</option>
                        <option value="Ordenadores">Ordenadores</option>
                        <option value="Periféricos">Periféricos</option>
                        <option value="Consolas y videojuegos">Consolas y videojuegos</option>
                        <option value="Móviles y tablets">Móviles y tablets</option>
                    </select>
                    <input type="text" className="buscar" placeholder="   Buscar" value={text} onChange={(e) => setText(e.target.value)} />
                    <button type="submit" className="btn-buscar"><i className="fa-solid fa-magnifying-glass"></i></button>
                </form>

                <section className="top-bar-right">
                    <div className="cart-wrapper">
                        <button className="oc-cart" onClick={() => onToggleCart(true)}><i className="fa-solid fa-cart-shopping"></i> Mi cesta <span className="cart-count">{cartCount}</span></button>
                        <Cart cart={cart} cartOpen={cartOpen} onClose={() => onToggleCart(false)} onChangeQty={onChangeQty} onRemove={onRemove} />
                    </div>
                </section>
            </nav>
            <hr />
        </header>
    );
}