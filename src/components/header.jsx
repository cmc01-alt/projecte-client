import { useState } from "react";

export default function Header({ category, onCategory, onSearch }) {
    const [text, setText] = useState("");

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
                        <button className="oc-cart"><i className="fa-solid fa-cart-shopping"></i> Mi cesta <span className="cart-count">0</span></button>
                    </div>
                </section>
            </nav>
            <hr />
        </header>
    );
}