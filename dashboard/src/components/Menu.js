

import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Menu = () => {
  const location = useLocation();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <a
        href="https://trade-pulse-full-stack-equity-portfolio-analytics-platform.vercel.app/"
        title="Go to TradePulse Home"
      >
        <img
          src="logo.svg"
          alt="TradePulse Logo"
          style={{ width: "60px" }}
        />
      </a>

      <div className="menus">
        <ul>
          {/* Return to Main Website */}
          <li>
            <a
              href="https://trade-pulse-full-stack-equity-portfolio-analytics-platform.vercel.app/"
              style={{ textDecoration: "none" }}
            >
              <p className={menuClass}>Home</p>
            </a>
          </li>

          <li>
            <Link style={{ textDecoration: "none" }} to="/">
              <p className={location.pathname === "/" ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>

          <li>
            <Link style={{ textDecoration: "none" }} to="/orders">
              <p className={location.pathname === "/orders" ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>

          <li>
            <Link style={{ textDecoration: "none" }} to="/holdings">
              <p className={location.pathname === "/holdings" ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>

          <li>
            <Link style={{ textDecoration: "none" }} to="/positions">
              <p className={location.pathname === "/positions" ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>

          <li>
            <Link style={{ textDecoration: "none" }} to="/funds">
              <p className={location.pathname === "/funds" ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>

          <li>
            <Link style={{ textDecoration: "none" }} to="/apps">
              <p className={location.pathname === "/apps" ? activeMenuClass : menuClass}>
                Apps
              </p>
            </Link>
          </li>
        </ul>

        <hr />

        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">TP</div>
          <p className="username">USER</p>
        </div>
      </div>
    </div>
  );
};

export default Menu;
