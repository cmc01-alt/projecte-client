export default function Banner() {
  return (
    <>
      <div className="top-banner">
        Expertos en tecnología con un servicio 5 estrellas
      </div>

      <section className="banner-section">
        <div className="banner-card apple">
          <div>
            <h2>Regala Apple</h2>
            <p>Enamórate del MacBook Air M4 con hasta un</p>
            <div className="badge">-30%</div>
            <p className="small-text">de descuento ahora</p>
          </div>
          <button className="add-button">+</button>
        </div>

        <div className="banner-card ofertas">
          <div>
            <span className="badge-purple">Hasta un</span>
            <h2>Ofertas TOP de la semana</h2>
            <p>Grandes descuentos en tecnología. ¡Aprovecha ahora!</p>
            <div className="badge badge-dark">-40%</div>
          </div>
          <button className="add-button">+</button>
        </div>

        <div className="banner-card reacondicionados">
          <div>
            <h2>Reacondicionados al mejor precio</h2>
            <p>Ahorra hasta un 20% respecto al mismo producto nuevo.</p>
          </div>
          <button className="add-button add-button-blue">+</button>
        </div>
      </section>
    </>
  );
}
