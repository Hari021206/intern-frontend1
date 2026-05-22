function Collection({ title, items }) {

  return (
    <section className="collection">

      <h2>{title}</h2>

      <div className="cards">

        {items.map((item, index) => (

          <div className="card" key={index}>

            <img src={item.image} alt={item.title} />

            <div className="content">
              <h3>{item.title}</h3>
              <p>{item.price}</p>
              <button>Buy Now</button>
            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Collection;