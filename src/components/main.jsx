import { useState, useEffect } from "react";

import Banner from "./banner";
import Dialog from "./dialog.jsx";
import { filterProducts } from "../functions/filter.jsx";
import { sortProducts } from "../functions/sort.jsx";

const categories = ["Componentes", "Ordenadores", "Periféricos", "Consolas y videojuegos", "Móviles y tablets"];

export default function Main({ search, category, onCategory, onAddToCart }) {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [dialog, setDialog] = useState(false);
    const [order, setOrder] = useState("-1");

    useEffect(() => {
        fetch("data/products.json")
            .then(res => res.json())
            .then(data => {
                if (data.length == 0) console.log("unable to load any product");
                else {
                    setProducts(data);
                    setFilteredProducts(data)
                }
            })
            .catch(error => console.error(error))
    }, [])

    useEffect(() => {
        const list = filterProducts(search, category, products);
        setFilteredProducts(sortProducts(order, list));
    }, [search, category, order, products])

    function handleDialogOpen(product) {
        setSelectedProduct(product);
        setDialog(true);
    }

    function handleDialogClose() {
        setDialog(false);
        setSelectedProduct(null);
    }

    function handleAddToCart(product) {
        onAddToCart(product);
        handleDialogClose();
    }

    return (
        <main>
            <Banner />

            <section className="seleccion-top">
                <div className="cabecera-seccion">
                    <h2>Selección TOP</h2>
                    <h3>Tus productos favoritos de tecnología con ofertas y descuentos exclusivos.</h3>
                    <select value={order} onChange={(e) => setOrder(e.target.value)}>
                        <option value="-1">Ordenar por...</option>
                        <option value="P">Precio: de menor a mayor</option>
                        <option value="D">Mayor descuento</option>
                    </select>
                </div>
                <div className="contenedor-carrusel">
                    <nav>
                        <button className={"filter-btn" + (category == "-1" ? " active" : "")} onClick={() => onCategory("-1")}>Todos</button>
                        {categories.map(cat =>
                            <button key={cat} className={"filter-btn" + (category == cat ? " active" : "")} onClick={() => onCategory(cat)}>{cat}</button>
                        )}
                    </nav>

                    <div className="products-grid">
                        {filteredProducts.length == 0 && <p className="no-results">No hay productos que coincidan con la búsqueda.</p>}
                        {filteredProducts.map(product =>
                            <article key={product.id} className="product-card" onClick={() => handleDialogOpen(product)}>
                                <div>
                                    {product.discount > 0 && <span className="discount-badge">{Math.round(product.discount * 100)}%</span>}
                                    <img src={"./images/products/"+product.image} alt={product.name} className="product-image" />
                                </div>
                                <div>
                                    <p className="product-title">{product.name}</p>
                                    <div className="product-price">
                                        <span className="current-price">{(product.price * (1 - product.discount)).toFixed(2)}€</span>
                                        {product.discount > 0 && <span className="old-price">{product.price}€</span>}
                                    </div>
                                </div>
                            </article>
                        )}
                    </div>
                </div>
            </section>

            <div className="modal" style={{ display: (dialog ? "block" : "") }} onClick={handleDialogClose}></div>
            {dialog && <Dialog product={selectedProduct} onClose={handleDialogClose} onAdd={handleAddToCart} />}
        </main>
    );
}