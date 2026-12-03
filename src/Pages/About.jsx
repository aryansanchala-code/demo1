import "./About.css";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1593032465175-481ac7f401a0"
          alt="Tailoring Work"
        />
      </div>

      <div className="about-content">

        <p>OUR STORY</p>

        <h2>
          Twenty-eight years
          <br />
          at one <i>cutting table.</i>
        </h2>

        <p>
          At TANTU, we believe that every
          outfit tells a story.

          Our tailoring combines traditional
          craftsmanship with modern style.
        </p>

        <a href="#contact">KNOW MORE</a>

      </div>

    </section>
  );
}

export default About;