import "./NavBar.css";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { FaBars, FaTimes } from "react-icons/fa";

const NavBar = () => {
  const [showBurger, setShowBurger] = useState(false);
  const [color, setColor] = useState(false);

  useEffect(() => {
    const changeColor = () => setColor(window.scrollY >= 100);
    window.addEventListener("scroll", changeColor);
    return () => window.removeEventListener("scroll", changeColor);
  }, []);

  const handleClick = () => setShowBurger((prev) => !prev);
  const handleHome = () => setShowBurger(false);

  return (
    <div className={color ? "header header-bg" : "header"}>
      <Link to="/">
        <h1 onClick={handleHome}>Welcome to my Portfolio</h1>
      </Link>
      <ul className={showBurger ? "nav-menu active" : "nav-menu"}>
        <li>
          <Link to="/" onClick={handleClick}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/projects" onClick={handleClick}>
            Projects
          </Link>
        </li>
        <li>
          <Link to="/about" onClick={handleClick}>
            About
          </Link>
        </li>
        <li>
          <Link to="/contact" onClick={handleClick}>
            Contact
          </Link>
        </li>
      </ul>
      <div className="hamburger" onClick={handleClick}>
        {showBurger ? (
          <FaTimes size={30} style={{ color: "white" }} />
        ) : (
          <FaBars size={30} style={{ color: "white" }} />
        )}
      </div>
    </div>
  );
};

export default NavBar;
