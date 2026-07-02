import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../../features/auth/store";
import { logoutUser } from "../../features/auth/api";
import { useThemeStore } from "../../features/theme/store";

const Menu = () => {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const user = useAuthStore((state) => state.user);
  const { theme, toggleTheme } = useThemeStore();
  const navigate = useNavigate();
  const location = useLocation();

  // Highlight menu based on current path
  React.useEffect(() => {
    const path = location.pathname;
    if (path === "/") setSelectedMenu(0);
    else if (path === "/orders") setSelectedMenu(1);
    else if (path === "/holdings") setSelectedMenu(2);
    else if (path === "/positions") setSelectedMenu(3);
    else if (path === "/funds") setSelectedMenu(4);
    else if (path === "/apps") setSelectedMenu(6);
  }, [location.pathname]);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
  };

  const handleProfileClick = (index) => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  const handleLogout = async () => {
    await logoutUser();
    navigate('/login');
  };

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container" style={{ display: 'flex', alignItems: 'center', flex: 1, justifyContent: 'space-between', paddingLeft: 'var(--space-4)' }}>
      <a href="http://localhost:3000/" style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--color-primary)', letterSpacing: '-0.5px', textDecoration: 'none' }}>TradeSphere</a>
      <div className="menus" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
        <ul style={{ display: 'flex', listStyle: 'none', margin: 0, padding: 0, gap: 'var(--space-4)' }}>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/"
              onClick={() => handleMenuClick(0)}
            >
              <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>
                Dashboard
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/orders"
              onClick={() => handleMenuClick(1)}
            >
              <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>
                Orders
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/holdings"
              onClick={() => handleMenuClick(2)}
            >
              <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>
                Holdings
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/positions"
              onClick={() => handleMenuClick(3)}
            >
              <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>
                Positions
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/funds"
              onClick={() => handleMenuClick(4)}
            >
              <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>
                Funds
              </p>
            </Link>
          </li>
          <li>
            <Link
              style={{ textDecoration: "none" }}
              to="/apps"
              onClick={() => handleMenuClick(6)}
            >
              <p className={selectedMenu === 6 ? activeMenuClass : menuClass}>
                Apps
              </p>
            </Link>
          </li>
        </ul>
        <hr />
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        <div className="profile" onClick={handleProfileClick} style={{ cursor: 'pointer', position: 'relative', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div className="avatar" style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--color-primary-hover)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: 600 }}>{user?.username?.substring(0, 2).toUpperCase() || "US"}</div>
          <p className="username" style={{ margin: 0, fontSize: '0.9rem', fontWeight: 500 }}>{user?.username || "USER"}</p>
          {isProfileDropdownOpen && (
            <div style={{ position: 'absolute', right: '0', top: 'calc(100% + 10px)', background: 'var(--bg-surface)', border: '1px solid var(--border-color)', padding: '0.5rem', borderRadius: '4px', zIndex: 100, boxShadow: 'var(--shadow-md)', minWidth: '120px' }}>
              <button onClick={handleLogout} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '0.5rem', width: '100%', textAlign: 'left', color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Menu;