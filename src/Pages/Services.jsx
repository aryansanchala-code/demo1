import "./Services.css";

function Services() {

  const services = [
    "Bespoke Tailoring",
    "Made-to-Measure Shirting",
    "Bridal & Occasion",
    "Alterations & Repairs"
  ];

  return (
    <section className="services" id="services">

      <p className="small-title">WHAT WE OFFER</p>

      <h2>A quiet kind of expertise.</h2>

      <div className="service-container">

        {services.map((item, index) => (
          <div className="service-card" key={index}>

            <span>0{index + 1}</span>

            <h3>{item}</h3>

            <p>
              Quality tailoring with perfect
              fitting and attention to detail.
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Services;