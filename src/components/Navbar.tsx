import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu, LogOut, Store } from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();
  const { user, logout, isCustomer, isOwner } = useAuth();

  useEffect(() => {
    if (user && isCustomer) {
      // Only load cart count for customers
      api.getCartCount().then((c) => setCartCount(c.count)).catch(() => setCartCount(0));
    }
  }, [user, isCustomer]);

  const handleSignOut = () => {
    logout();
    setCartCount(0);
    navigate("/");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))] flex items-center justify-center">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <span className="font-bold text-xl text-foreground">Fizy - Food Hub</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {isOwner ? (
              <>
                <Link to="/owner/dashboard" className="text-foreground hover:text-primary transition-colors font-medium">
                  Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link to="/" className="text-foreground hover:text-primary transition-colors font-medium">
                  Home
                </Link>
                <Link to="/restaurants" className="text-foreground hover:text-primary transition-colors font-medium">
                  Restaurants
                </Link>
                <Link to="/orders" className="text-muted-foreground hover:text-primary transition-colors font-medium">
                  Orders
                </Link>
              </>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            {isCustomer && (
              <Button
                variant="ghost"
                size="icon"
                className="relative"
                onClick={() => navigate("/cart")}
              >
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            )}
            {user ? (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="hidden md:flex"
                  onClick={handleSignOut}
                >
                  <LogOut className="h-5 w-5" />
                </Button>
              </>
            ) : (
              <Button
                className="hidden md:flex bg-gradient-to-r from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))] hover:opacity-90 transition-opacity"
                onClick={() => navigate("/auth")}
              >
                Sign In
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-4">
              {isOwner ? (
                <Link to="/owner/dashboard" className="text-foreground hover:text-primary transition-colors font-medium">
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link to="/" className="text-foreground hover:text-primary transition-colors font-medium">
                    Home
                  </Link>
                  <Link to="/restaurants" className="text-foreground hover:text-primary transition-colors font-medium">
                    Restaurants
                  </Link>
                  <Link to="/orders" className="text-foreground hover:text-primary transition-colors font-medium">
                    Orders
                  </Link>
                </>
              )}
              {user ? (
                <Button
                  className="w-full"
                  variant="outline"
                  onClick={handleSignOut}
                >
                  Sign Out
                </Button>
              ) : (
                <Button
                  className="w-full bg-gradient-to-r from-[hsl(var(--orange-start))] to-[hsl(var(--orange-end))] hover:opacity-90 transition-opacity"
                  onClick={() => navigate("/auth")}
                >
                  Sign In
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
