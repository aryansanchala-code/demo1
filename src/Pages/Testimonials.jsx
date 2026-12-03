import "./Testimonials.css";

function Testimonials() {
  return (
    <section className="testimonials">

      <p>CLIENT STORIES</p>

      <h2>Worn often. Remembered longer.</h2>

      <div className="review-container">

        <div className="review-card">

          <h3>Rahul Patel</h3>

          <p>
            "The fitting was perfect and
            the quality was excellent."
          </p>

          <span>★★★★★</span>

        </div>

        <div className="review-card">

          <h3>Amit Shah</h3>

          <p>
            "Very professional tailoring
            and beautiful designs."
          </p>

          <span>★★★★★</span>

        </div>

      </div>

    </section>
  );
}

export default Testimonials;