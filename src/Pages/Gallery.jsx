import "./Gallery.css";

function Gallery() {

  const images = [
    "https://images.unsplash.com/photo-1598033129183-c4f50c736f10",
    "https://images.unsplash.com/photo-1591047139829-d91aecb6caea",
    "https://images.unsplash.com/photo-1593032465175-481ac7f401a0",
    "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17"
  ];

  return (
    <section className="gallery" id="gallery">

      <p>OUR WORK</p>

      <h2>Cloth, chalk and hand work.</h2>

      <div className="gallery-container">

        {images.map((image, index) => (
          <img
            src={image}
            alt="Tailoring Work"
            key={index}
          />
        ))}

      </div>

    </section>
  );
}

export default Gallery;