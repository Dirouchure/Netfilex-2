 import "./Header.css";
import netfilex from "../assets/images/netfilex.png";

import {
  FaSearch,
  FaBell,
  FaUserCircle,
  FaCaretDown
} from "react-icons/fa";

function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <nav>
          <a href="#">
            <img src={netfilex} alt="Netfilex Logo" className="logo-img" />
          </a>
          <a href="#">Home</a>
          <a href="#">TV Shows</a>
          <a href="#">Movies</a>
          <a href="#">New & Popular</a>
          <a href="#">My List</a>
        </nav>
      </div>

      <div className="header-right">
        <FaSearch className="icon" />
        <FaBell className="icon" />

        <div className="profile">
          <FaUserCircle className="profile-icon" />
          <FaCaretDown className="dropdown-icon" />
        </div>
      </div>
    </header>
  );
}

export default Header;
