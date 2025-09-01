import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";
import logo from "../../../assets/logo.svg";
import { CiSearch } from "react-icons/ci";
import shop from "../../../assets/shopping-cart.png";
// import user from "../../../assets/user-b.png";
import Profile from "./profile/Profile";


function Navbar() {
  return (
    <>
      <div
        className="shadow-sm  d-flex align-items-center justify-content-between py-3 px-4 nav"
        style={{ backgroundColor: "#fff" }}
      >
        <div className="d-flex align-items-center" id="nav_nav">
          <Link to="/">
            <img src={logo} alt="" className="logo-img " />
          </Link>
          <div className="search">
            <CiSearch className="icon" />
            <input type="text" placeholder="جستجو" />
          </div>
        </div>

        <ul className="d-flex m-0 list-unstyled">
          <li>
            <Profile />
          </li>


          
          <div className="line"></div>
          <li>
            <Link to="/store">
              <img src={shop} alt="" className="shop-icon" />
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}

export default Navbar;
