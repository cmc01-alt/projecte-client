export default function Dialog({ product, onClose, onAdd }) {
    return (
        <dialog className="modal-detail" open>
            <section className="product-detail">
                <div>
                    {product.discount > 0 && <span className="discount-badge">{Math.round(product.discount * 100)}%</span>}
                    <img src={"./images/products/" + product.image} alt={product.name} className="product-image" />
                </div>
                <div>
                    <h2>{product.name}</h2>
                    <p>{product.category} · {product.subcategory}</p>
                    <div className="product-price">
                        <span className="current-price">{(product.price * (1 - product.discount)).toFixed(2)}€</span>
                        {product.discount > 0 && <span className="old-price">{product.price}€</span>}
                    </div>
                    <p>{product.description}</p>
                </div>
            </section>
            <div className="modal-buttons">
                <button id="btn-close-modal" onClick={onClose}>Cerrar</button>
                <button id="add-to-cart" onClick={() => onAdd(product)}>Añadir al carrito</button>
            </div>
        </dialog>
    );
}
