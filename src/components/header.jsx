export default function Header() {
    return (
        <header>
            <nav>
                <a href="#"><img src="./images/logo-llm.png" alt="PcComponentes" className="logo" /></a>

                <section className="barra-busqueda">
                    <select className="catalogo">
                        <option value="-1">Todo el catálogo</option>
                        <option value="Componentes">Componentes</option>
                        <option value="Ordenadores">Ordenadores</option>
                        <option value="Periféricos">Periféricos</option>
                        <option value="Consolas y videojuegos">Consolas y videojuegos</option>
                        <option value="Móviles y tablets">Móviles y tablets</option>
                    </select>
                    <input type="text" className="buscar" placeholder="   Buscar" />
                    <button className="btn-buscar"><i className="fa-solid fa-magnifying-glass"></i></button>
                </section>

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