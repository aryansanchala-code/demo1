import "./Product.css";

function Product() {

  const products = [
    {
      name: "Classic Suit",
      price: "Premium Collection",
      image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea"
    },
    {
      name: "Formal Shirt",
      price: "Made to Measure",
      image: "https://images.unsplash.com/photo-1603252109303-2751441dd157"
    },
    {
      name: "Premium Fabric",
      price: "Luxury Collection",
      image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17"
    }
  ];

  return (
    <section className="products" id="products">

      <p>OUR COLLECTION</p>

      <h2>Made for your style.</h2>

      <div className="product-container">

        {products.map((item, index) => (
          <div className="product-card" key={index}>

            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p>{item.price}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Product;