import { useState } from "react";
import { NavLink } from "react-router-dom";
import bar from "../../img/bar.png";
import close from "../../img/close.png";
import logo from "../../img/logo-name.png";
import "./menu.css";

const Menu = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
        <header>
          <div className="logo">
          <NavLink to="/" end>
            <img src={logo} className="logo"  alt="logo" />
          </NavLink>
          </div>
          
          <input
            type="checkbox"
            id="check"
            checked={menuOpen}
            onChange={(event) => setMenuOpen(event.target.checked)}
          />
    <label htmlFor="check" className="checkbtn" aria-label="Open menu">
      <img src={bar} alt="" />
    </label>

    <label htmlFor="check" className="closebtn" aria-label="Close menu">
      <img src={close} alt="" />
    </label>
    
          <ul className="navigation" onClick={() => setMenuOpen(false)}>
      <li>
        <NavLink to="/" end>Home</NavLink>
            </li>
            <li>
        <NavLink to="/movies">Movies</NavLink>
            </li>
            <li>
        <NavLink to="/tvshows">TV Shows</NavLink>
            </li>
            <li>
        <NavLink to="/comics">Comics</NavLink>
            </li>
            <li>
        <NavLink to="/games">Games</NavLink>
            </li>
          </ul>
        </header>
    
  );
};

export default Menu;
