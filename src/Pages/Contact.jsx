import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact">

      <div className="contact-info">

        <p>GET IN TOUCH</p>

        <h2>Let's create your perfect fit.</h2>

        <h4>Address</h4>
        <p>Ahmedabad, Gujarat, India</p>

        <h4>Phone</h4>
        <p>+91 9876543210</p>

        <h4>Email</h4>
        <p>info@tantu.com</p>

      </div>

      <div className="contact-form">

        <h2>Book an Appointment</h2>

        <form>

          <input
            type="text"
            placeholder="Your Name"
          />

          <input
            type="tel"
            placeholder="Phone Number"
          />

          <input
            type="email"
            placeholder="Email Address"
          />

          <textarea
            placeholder="Your Message"
          ></textarea>

          <button type="button">
            SEND MESSAGE
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;