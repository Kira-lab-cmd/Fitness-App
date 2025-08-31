import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Dumbbell,
  Salad,
  UserCircle,
  Home,
  BarChart3,
  Menu,
  X,
  LogOut,
  Calculator,
} from "lucide-react";
import AuthContext from "../../context/AuthContext";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAuthenticated, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsMenuOpen(false);
  };

  const menuItems = [
    { name: "Anasayfa", path: "/", icon: <Home className="w-5 h-5" /> },
    {
      name: "BMI Hesaplayıcı",
      path: "/calculator",
      icon: <Calculator className="w-5 h-5" />,
    },
  ];

  const authMenuItems = [
    {
      name: "Gösterge paneli",
      path: "/dashboard",
      icon: <BarChart3 className="w-5 h-5" />,
    },
    {
      name: "Egzersizler",
      path: "/workouts",
      icon: <Dumbbell className="w-5 h-5" />,
    },
    {
      name: "Beslenme",
      path: "/nutrition",
      icon: <Salad className="w-5 h-5" />,
    },
    {
      name: "Profil",
      path: "/profile",
      icon: <UserCircle className="w-5 h-5" />,
    },
    {
      name: "Hazırlayanlar",
      path: "/Hazırlayanlar",
      icon: <UserCircle className="w-5 h-5" />,
    },
  ];

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Dumbbell className="h-8 w-8 text-blue-600" />
            <Link to="/" className="text-2xl font-bold text-gray-800">
              Fit Yaşam
            </Link>
          </div>

          <nav className="hidden md:flex space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
              >
                {item.icon}
                <span className="ml-1">{item.name}</span>
              </Link>
            ))}

            {isAuthenticated ? (
              <>
                {authMenuItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
                  >
                    {item.icon}
                    <span className="ml-1">{item.name}</span>
                  </Link>
                ))}
                <button
                  onClick={handleLogout}
                  className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="ml-1">Çıkış Yap</span>
                </button>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="text-blue-600 hover:text-blue-800 transition-colors"
                >
                  Giriş
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors"
                >
                  Kayıt
                </Link>
              </div>
            )}
          </nav>

          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-600 hover:text-blue-600 focus:outline-none"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 space-y-3 pb-3">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="flex items-center py-2 text-gray-600 hover:text-blue-600 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.icon}
                <span className="ml-2">{item.name}</span>
              </Link>
            ))}

            {isAuthenticated ? (
              <>
                {authMenuItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className="flex items-center py-2 text-gray-600 hover:text-blue-600 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.icon}
                    <span className="ml-2">{item.name}</span>
                  </Link>
                ))}
                <button
                  onClick={handleLogout}
                  className="flex items-center w-full text-left py-2 text-gray-600 hover:text-blue-600 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="ml-2">LÇıkış</span>
                </button>
              </>
            ) : (
              <div className="flex flex-col space-y-3 pt-2">
                <Link
                  to="/login"
                  className="text-blue-600 hover:text-blue-800 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Giriş
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition-colors inline-block"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Kayıt
                </Link>
              </div>
            )}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
