export default function Cart({ cart, cartOpen, onClose, onChangeQty, onRemove }) {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    return (
        <>
            <div className={"cart-sidebar" + (cartOpen ? " open" : "")}>
                <div className="cart-header">
                    <h2 className="cart-title">Mi Cesta</h2>
                    <button className="btn-cerrar" onClick={onClose}>✕</button>
                </div>
                <hr />
                <div className="cart-content">
                    {cart.length == 0 && <p className="cart-empty">Tu cesta está vacía</p>}
                    {cart.map(item =>
                        <div className="cart-item" key={item.id}>
                            <img src={"./images/products/" + item.image} alt={item.name} />
                            <div>
                                <p>{item.name}</p>
                                <div className="cart-qty">
                                    <button onClick={() => onChangeQty(item.id, -1)}>-</button>
                                    <span>{item.qty}</span>
                                    <button onClick={() => onChangeQty(item.id, 1)}>+</button>
                                </div>
                            </div>
                            <button className="btn-remove" onClick={() => onRemove(item.id)}><i className="fa-solid fa-trash"></i></button>
                        </div>
                    )}
                </div>
                <div className="cart-total">
                    <span>Total</span>
                    <span>{total.toFixed(2)}€</span>
                </div>
            </div>
            <div className={"cart-overlay" + (cartOpen ? " open" : "")} onClick={onClose}></div>
        </>
    );
}
