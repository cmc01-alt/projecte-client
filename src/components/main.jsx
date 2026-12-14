import Banner from "./banner";


export default function Main() {
    return (
        <main>
            <Banner />

            <section className="seleccion-top">
                <div className="cabecera-seccion">
                    <h2>Selección TOP</h2>
                    <h3>Tus productos favoritos de tecnología con ofertas y descuentos exclusivos.</h3>
                    <select>
                        <option value="-1">Ordenar por...</option>
                        <option value="P">Precio: de menor a mayor</option>
                        <option value="D">Mayor descuento</option>
                    </select>
                </div>
                <div className="contenedor-carrusel">
                    <nav>
                        <button className="filter-btn active">Todos</button>
                        <button className="filter-btn">Componentes</button>
                        <button className="filter-btn">Ordenadores</button>
                        <button className="filter-btn">Periféricos</button>
                        <button className="filter-btn">Consolas y videojuegos</button>
                        <button className="filter-btn">Móviles y tablets</button>
                    </nav>

                    <div className="products-grid">
                        <article className="product-card">
                            <div>
                                <span className="discount-badge">57%</span>
                                <img src="./images/products/23.webp" alt="Procesador AMD Ryzen 5 5500" className="product-image" />
                            </div>
                            <div>
                                <p className="product-title">Procesador AMD Ryzen 5 5500 3.6GHz Box</p>
                                <div className="product-price">
                                    <span className="current-price">81.27€</span>
                                    <span className="old-price">189€</span>
                                </div>
                            </div>
                        </article>

                        <article className="product-card">
                            <div>
                                <img src="./images/products/1.webp" alt="Sony PlayStation 5 Slim" className="product-image" />
                            </div>
                            <div>
                                <p className="product-title">Sony PlayStation 5 Slim Chasis E</p>
                                <div className="product-price">
                                    <span className="current-price">649.99€</span>
                                </div>
                            </div>
                        </article>

                    </div>
                </div>
            </section>
        </main>
    );
}