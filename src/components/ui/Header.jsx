import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Icon from "../AppIcon";
import Button from "./Button";
import { IoMdLogIn } from "react-icons/io";
import LoginModal from "../LoginModal/LoginModal";
// Use public image path because src/assets/Logo.png is not present in the repo
const Logo = "/assets/images/no_image.png";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAccountSidebarOpen, setIsAccountSidebarOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authNotice, setAuthNotice] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  // Initialize auth state from localStorage
  useEffect(() => {
    const hasToken = !!localStorage.getItem('auth_token');
    setIsLoggedIn(hasToken);

    // Optional: sync across tabs
    const onStorage = (e) => {
      if (e.key === 'auth_token') {
        setIsLoggedIn(!!e.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const navigationItems = [
    { label: "Home", path: "/3d-interactive-homepage", icon: "Home" },
    { label: "Browse Cakes", path: "/cake-category-browse", icon: "Search" },
    { label: "Custom Designer", path: "/3d-custom-cake-designer", icon: "Palette" },
    { label: "Cart", path: "/shopping-cart-checkout", icon: "ShoppingCart" },
    { label: "About Us", path: "/about", icon: "Info" },
    { label: "Contact", path: "/contact", icon: "Phone" },
  ];

  const isActivePath = (path) => location?.pathname === path;

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const toggleAccountSidebar = () => setIsAccountSidebarOpen(!isAccountSidebarOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border shadow-soft">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          {/* Logo Section */}
          <Link to="/3d-interactive-homepage" className="flex items-center space-x-2">
            <img src={Logo} alt="Cuppie Cake Logo" className="w-10 h-10 rounded-md" />
            <span className="text-xl font-heading font-semibold text-foreground">
              Cuppie Cake
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navigationItems?.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${isActivePath(item.path)
                  ? "text-primary bg-accent"
                  : "text-foreground hover:text-primary hover:bg-accent/50"
                  }`}
              >
                <Icon name={item.icon} size={18} />
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <Link
                  to="/shopping-cart-checkout"
                  className="flex items-center gap-2 px-3 py-2 rounded-md border border-border hover:bg-accent/50 transition"
                  title="Cart"
                >
                  <Icon name="ShoppingCart" size={18} />
                  <span className="hidden sm:inline">Cart</span>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="User"
                  onClick={toggleAccountSidebar}
                  className="text-foreground hover:text-primary"
                >
                  Account
                </Button>
                <Link
                  to="/3d-custom-cake-designer"
                  className="flex items-center gap-2 whitespace-nowrap px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition"
                >
                  <Icon name="Palette" size={18} /> Custom Design
                </Link>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="User"
                  onClick={toggleAccountSidebar}
                  className="text-foreground hover:text-primary"
                >
                  Account
                </Button>
                <button
                  onClick={() => setShowLogin(true)}
                  className="flex items-center gap-2 whitespace-nowrap px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition"
                >
                  <IoMdLogIn /> Login
                </button>
              </>
            )}
            {showLogin && (
              <LoginModal
                onClose={() => setShowLogin(false)}
                onSuccess={() => {
                  setIsLoggedIn(true);
                  setShowLogin(false);
                  setAuthNotice("Signed in successfully");
                  setTimeout(() => setAuthNotice(""), 3000);
                  navigate("/3d-custom-cake-designer");
                }}
              />
            )}
          </div>

          {/* Mobile Buttons */}
          <div className="md:hidden flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              iconName="User"
              onClick={toggleAccountSidebar}
              className="text-foreground hover:text-primary"
            />
            <Button
              variant="ghost"
              size="icon"
              iconName={isMobileMenuOpen ? "X" : "Menu"}
              onClick={toggleMobileMenu}
              className="text-foreground hover:text-primary"
            />
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background border-t border-border shadow-medium">
            <nav className="px-4 py-4 space-y-2">
              {navigationItems?.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMobileMenu}
                  className={`flex items-center space-x-3 px-3 py-3 rounded-md text-sm font-medium transition-smooth ${isActivePath(item.path)
                    ? "text-primary bg-accent"
                    : "text-foreground hover:text-primary hover:bg-accent/50"
                    }`}
                >
                  <Icon name={item.icon} size={20} />
                  <span>{item.label}</span>
                </Link>
              ))}

              {/* Mobile Login Button */}
              {isLoggedIn ? (
                <div className="grid grid-cols-1 gap-2">
                  <Link
                    to="/shopping-cart-checkout"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-2 px-3 py-3 rounded-md text-sm font-medium text-foreground hover:text-primary hover:bg-accent/50 transition-smooth"
                  >
                    <Icon name="ShoppingCart" size={18} />
                    <span>Cart</span>
                  </Link>
                  <Link
                    to="/3d-custom-cake-designer"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-2 px-3 py-3 rounded-md text-sm font-medium text-foreground hover:text-primary hover:bg-accent/50 transition-smooth"
                  >
                    <Icon name="Palette" size={18} />
                    <span>Custom Design</span>
                  </Link>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => setShowLogin(true)}
                    className="flex items-center justify-center gap-2 w-full text-center px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition"
                  >
                    <IoMdLogIn /> Login
                  </button>
                  {showLogin && (
                    <LoginModal
                      onClose={() => setShowLogin(false)}
                      onSuccess={() => {
                        setIsLoggedIn(true);
                        setShowLogin(false);
                      }}
                    />
                  )}
                </>
              )}
            </nav>
          </div>
        )}
      </header>

      {/* Account Sidebar */}
      {isAccountSidebarOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
            onClick={toggleAccountSidebar}
          />

          {/* Sidebar */}
          <div className="fixed top-0 right-0 z-50 h-full w-full sm:w-80 bg-background border-l border-border shadow-large transition-transform">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="text-lg font-heading font-semibold text-foreground">
                My Account
              </h2>
              <Button
                variant="ghost"
                size="icon"
                iconName="X"
                onClick={toggleAccountSidebar}
                className="text-foreground hover:text-primary"
              />
            </div>

            <nav className="p-4 space-y-2">
              <Link
                to="/user-account-dashboard"
                onClick={toggleAccountSidebar}
                className={`flex items-center space-x-3 px-3 py-3 rounded-md text-sm font-medium transition-smooth ${isActivePath("/user-account-dashboard")
                  ? "text-primary bg-accent"
                  : "text-foreground hover:text-primary hover:bg-accent/50"
                  }`}
              >
                <Icon name="User" size={20} />
                <span>Dashboard</span>
              </Link>

              <Link
                to="/order-tracking-history"
                onClick={toggleAccountSidebar}
                className={`flex items-center space-x-3 px-3 py-3 rounded-md text-sm font-medium transition-smooth ${isActivePath("/order-tracking-history")
                  ? "text-primary bg-accent"
                  : "text-foreground hover:text-primary hover:bg-accent/50"
                  }`}
              >
                <Icon name="Package" size={20} />
                <span>Order History</span>
              </Link>

              <div className="pt-4 border-t border-border">
                <button className="flex items-center space-x-3 px-3 py-3 rounded-md text-sm font-medium text-foreground hover:text-primary hover:bg-accent/50 transition-smooth w-full text-left">
                  <Icon name="Settings" size={20} />
                  <span>Settings</span>
                </button>
                <button className="flex items-center space-x-3 px-3 py-3 rounded-md text-sm font-medium text-foreground hover:text-primary hover:bg-accent/50 transition-smooth w-full text-left">
                  <Icon name="HelpCircle" size={20} />
                  <span>Help & Support</span>
                </button>
                <button
                  onClick={() => {
                    localStorage.removeItem('auth_token');
                    localStorage.removeItem('auth_user');
                    setIsLoggedIn(false);
                    setIsAccountSidebarOpen(false);
                  }}
                  className="flex items-center space-x-3 px-3 py-3 rounded-md text-sm font-medium text-destructive hover:bg-destructive/10 transition-smooth w-full text-left"
                >
                  <Icon name="LogOut" size={20} />
                  <span>Sign Out</span>
                </button>
              </div>
            </nav>
          </div>
        </>
      )}
    </>
  );
};

export default Header;
