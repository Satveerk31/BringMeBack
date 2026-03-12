import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import appContext from '../context/UserAuth';
import ThemeController from '../ui/ThemeController';
import { navLinks } from '../assets/assets';
import axios from '../utils/axiosInstance';
import toast from 'react-hot-toast';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { navigate, user, setuser, setloading } = useContext(appContext);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleLogout = async () => {
    try {
      setloading(true);
      await axios.get(`${import.meta.env.VITE_API_URL}/user/auth/logout`, {
        withCredentials: true,
      });
      setuser(null);
      localStorage.removeItem('user');
      toast.success('Logged out successfully');
    } catch (err) {
      console.log(err);
    } finally {
      setloading(false);
    }
  };

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        scrolled ? 'p-2 md:p-4' : 'p-4 md:p-8'
      }`}
    >
      <nav
        className={`
          mx-auto max-w-7xl transition-all duration-500 border border-base-content/5 shadow-2xl 
          backdrop-blur-3xl
          ${isOpen ? 'rounded-3xl' : 'rounded-2xl md:rounded-full'}
        `}
      >
        <div className="px-4 md:px-8">
          <div className="flex justify-between h-16 md:h-20 items-center">
            <Link
              to="/"
              className="flex-shrink-0 flex items-center group no-underline"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center mr-3 rotate-3 group-hover:rotate-0 transition-all duration-500 bg-primary shadow-lg shadow-primary/30">
                <span className="text-primary-content font-black text-xl md:text-2xl">
                  B
                </span>
              </div>
              <span className="text-base-content text-xl md:text-2xl font-black tracking-tight block">
                BringMe<span className="text-primary">Back</span>
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-2">
              <div className="flex items-center bg-base-200/50 p-1.5 rounded-full border border-base-content/5">
                {navLinks.map((link) => {
                  const isActive = location.pathname === link.href;
                  return (
                    <Link
                      key={link.name}
                      to={link.href}
                      className={`relative px-5 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all duration-300 
                        ${
                          isActive
                            ? 'bg-base-100 text-primary shadow-sm'
                            : 'text-base-content/60 hover:text-base-content hover:bg-base-100/50'
                        }`}
                    >
                      {link.name}
                    </Link>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 ml-4">
                <div className="h-8 w-[1px] bg-base-content/10 mx-2 hidden lg:block"></div>
                <button
                  onClick={() => navigate('/profile')}
                  className="p-3 cursor-pointer rounded-full border border-base-content/10 hover:border-primary hover:text-primary transition-all duration-300 bg-base-100 shadow-sm"
                  aria-label="Profile"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </button>
                <ThemeController />
                {!user ? (
                  <button
                    onClick={() => navigate('/login')}
                    className="bg-primary cursor-pointer text-primary-content px-8 py-3 rounded-full font-black text-sm hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-primary/20"
                  >
                    Login
                  </button>
                ) : (
                  <button
                    onClick={() => handleLogout()}
                    className="bg-error cursor-pointer text-primary-content px-8 py-3 rounded-full font-black text-sm hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-primary/20"
                  >
                    Logout
                  </button>
                )}
              </div>
            </div>

            <div className="md:hidden flex items-center gap-3">
              <ThemeController />
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`focus:outline-none p-2.5 rounded-2xl transition-all duration-300 ${isOpen ? 'bg-primary text-primary-content rotate-90' : 'bg-base-200 text-base-content'}`}
                aria-expanded={isOpen}
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {isOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div
          className={`
          md:hidden px-4 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
          ${isOpen ? 'max-h-[600px] opacity-100 pb-6' : 'max-h-0 opacity-0'}
        `}
        >
          <div className="flex flex-col space-y-2 pt-4 border-t border-base-content/5">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`font-bold py-4 px-6 rounded-2xl transition-all duration-200 flex items-center justify-between
                    ${isActive ? 'bg-primary/10 text-primary' : 'hover:bg-base-200 text-base-content/70 hover:text-base-content'}`}
                >
                  {link.name}
                  {isActive && (
                    <div className="w-2 h-2 rounded-full bg-primary shadow-glow"></div>
                  )}
                </Link>
              );
            })}

            <div className="grid grid-cols-2 gap-3 pt-6 mt-4 border-t border-base-content/5">
              <button
                onClick={() => navigate('/profile')}
                className="flex items-center justify-center gap-2 py-4 rounded-2xl bg-base-200 text-base-content font-black hover:bg-base-300 transition-colors"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                Profile
              </button>
              {!user ? (
                <button
                  onClick={() => navigate('/login')}
                  className="py-4 rounded-2xl  bg-primary text-primary-content font-black shadow-xl shadow-primary/20 active:scale-95 transition-all"
                >
                  Login
                </button>
              ) : (
                <button
                  onClick={() => handleLogout()}
                  className="py-4 rounded-2xl bg-error text-primary-content font-black shadow-xl shadow-primary/20 active:scale-95 transition-all"
                >
                  Logout
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
