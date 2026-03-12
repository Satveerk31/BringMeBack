import React, { useEffect, useContext } from 'react';
import {
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Browse from './pages/Browse';
import Profile from './pages/Profile';
import AddItem from './pages/AddItem';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Item from './pages/Item';
import ForgotPassword from './pages/ForgotPassword';
import { Toaster } from 'react-hot-toast';
import appContext from './context/UserAuth';
import toast from 'react-hot-toast';
import axios from './utils/axiosInstance'; 

const App = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, setuser } = useContext(appContext);

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const oauthStatus = urlParams.get('oauth');
    const userParam = urlParams.get('user');
    const token = urlParams.get('token');

    if (oauthStatus === 'success' && userParam && token) {
      const handleOAuthLogin = async () => {
        try {
          await axios.post(
            `${import.meta.env.VITE_API_URL}/user/auth/set-token`,
            { token },
            { withCredentials: true }
          );

          const userData = JSON.parse(decodeURIComponent(userParam));
          setuser(userData);
          localStorage.setItem('user', JSON.stringify(userData));
          toast.success('Successfully logged in with Google!');
          navigate('/', { replace: true });
        } catch (error) {
          console.error('Error processing OAuth login:', error);
          toast.error('Failed to process login data');
          navigate('/login', { replace: true });
        }
      };
      handleOAuthLogin();
    } else if (oauthStatus === 'error') {
      const errorMessage = urlParams.get('message') || 'OAuth login failed';
      toast.error(decodeURIComponent(errorMessage));
      navigate('/login', { replace: true });
    }
  }, [location.search, setuser, navigate]);

  useEffect(() => {
    const intervalId = setInterval(
      async () => {
        try {
          await axios.get(`${import.meta.env.VITE_API_URL}/health`, {
            withCredentials: true,
          });
        } catch (err) {
          console.error('Health check failed:', err);
          toast.error('Server is down. Please try again later.');
        }
      },
      5 * 60 * 1000
    );

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="">
      {location.pathname !== '/login' &&
        location.pathname !== '/signup' &&
        location.pathname !== '/forgot-password' && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/browse"
          element={user ? <Browse /> : <Navigate to="/login" />}
        />
        <Route
          path="/profile"
          element={user ? <Profile /> : <Navigate to="/login" />}
        />
        <Route
          path="/add-item"
          element={user ? <AddItem /> : <Navigate to="/login" />}
        />
        <Route
          path="/item/:id"
          element={user ? <Item /> : <Navigate to="/login" />}
        />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
      {location.pathname !== '/login' &&
        location.pathname !== '/signup' &&
        location.pathname !== '/add-item' &&
        location.pathname !== '/forgot-password' && <Footer />}
      <Toaster position="bottom-right" />
    </div>
  );
};

export default App;
