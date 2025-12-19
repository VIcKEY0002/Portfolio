import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar-custom" data-aos="fade-down">

      <a className="navbar-brand-custom" href="#">
        MyPortfolio
      </a>

      <div className="nav-links" data-aos="fade-left">
        <a href="#home">Home</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

    </nav>
  );
}

export default Navbar;

