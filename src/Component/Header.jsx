import "./Header.css";

function Header() {
  return (
    <header className="header">

      <h2>TANTU.</h2>

      <nav>
        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#about">About</a>
        <a href="#products">Collections</a>
        <a href="#gallery">Gallery</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="#contact" className="header-btn">
        BOOK A FITTING
      </a>

    </header>
  );
}

export default Header;