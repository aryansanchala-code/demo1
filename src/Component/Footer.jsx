import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div>

        <h2>TANTU.</h2>

        <p>The Art of Tailoring</p>

        <p>
          Creating timeless clothing
          with perfect fitting.
        </p>

      </div>

      <div>

        <h3>QUICK LINKS</h3>

        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#products">Collections</a>

      </div>

      <div>

        <h3>CONTACT</h3>

        <p>Ahmedabad, Gujarat</p>

        <p>+91 9876543210</p>

        <p>info@tantu.com</p>

      </div>

      <div className="copyright">

        <p>© 2026 TANTU. All Rights Reserved.</p>

      </div>

    </footer>
  );
}

export default Footer;