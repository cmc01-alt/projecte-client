export default function Footer() {
    return (
        <footer className="pc-footer">
            <div className="brands">
                <img src="./images/footer/hp.png" alt="HP" />
                <img src="./images/footer/samsung.png" alt="Samsung" />
                <img src="./images/footer/apple.png" alt="Apple" />
                <img src="./images/footer/intel.png" alt="Intel" />
                <img src="./images/footer/windows11.png" alt="Windows 11" />
                <img src="./images/footer/corsair-brand-store.png" alt="Corsair" />
                <img src="./images/footer/logitech-logo.png" alt="Logitech" />
                <img src="./images/footer/logos-partners-asus-1-2.png" alt="Asus" />
            </div>
            <div className="footer-container">
                <div className="footer-info">
                    <h4>PcComponentes es tu tienda online de tecnología e informática</h4>
                    <p>Somos la <b>tienda online líder en tecnología</b>, basada en la confianza, la experiencia de compra y el conocimiento del sector tecnológico.</p>
                    <h4>Los expertos en tecnología más comprometidos contigo</h4>
                    <ul>
                        <li><b>Envíos gratuitos</b> a partir de 50€ siempre en <b>24 horas*</b>.</li>
                        <li><b>Garantía</b> con la mejor solución para ti en <b>24h</b>.</li>
                        <li><b>Devoluciones gratuitas</b>.</li>
                    </ul>
                </div>
                <div className="footer-links">
                    <div>
                        <h5>Por qué comprar</h5>
                        <a href="#">Cómo comprar</a>
                        <a href="#">Formas de pago</a>
                        <a href="#">Gastos de envío</a>
                        <a href="#">Preguntas frecuentes</a>
                    </div>
                    <div>
                        <h5>Quiénes somos</h5>
                        <a href="#">Quiénes somos</a>
                        <a href="#">Nuestras tiendas</a>
                        <a href="#">Aviso legal</a>
                        <a href="#">Privacidad</a>
                    </div>
                    <div>
                        <h5>Comunidad</h5>
                        <a href="#"><i className="fab fa-instagram"></i> Instagram</a>
                        <a href="#"><i className="fab fa-youtube"></i> Youtube</a>
                        <a href="#"><i className="fab fa-tiktok"></i> TikTok</a>
                    </div>
                    <div className="badges-payments">
                        <div className="badges">
                            <img src="./images/footer/eAward.png" alt="E-awards" />
                            <img src="./images/footer/eCommerceAwards.png" alt="Awards España" />
                        </div>
                        <div className="payments">
                            <img src="./images/footer/mastercard.png" alt="Mastercard" />
                            <img src="./images/footer/Visa.png" alt="Visa" />
                            <img src="./images/footer/Paypal.png" alt="Paypal" />
                            <img src="./images/footer/GooglePay.png" alt="Google Pay" />
                            <img src="./images/footer/ApplePay.png" alt="Apple Pay" />
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    Proyecto de clase 1º DAW (LLM) · Clon de PcComponentes pasado a React en 2º DAW (DWeC).
                </div>
            </div>
        </footer>
    );
}