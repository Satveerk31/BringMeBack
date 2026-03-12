import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import appContext from '../context/UserAuth';
import { Mail, Lock, ArrowRight, Chrome, MapPin, Users } from 'lucide-react';
import axios from '../utils/axiosInstance';
import toast from 'react-hot-toast';

const Login = () => {
  const { navigate, loading, setloading, setuser } = useContext(appContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setloading(true);
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/user/auth/login`,
        { email, password },
        { withCredentials: true }
      );
      console.log('Login successful:', res.data);
      if (res.data.user) {
        setuser(res.data.user);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        navigate('/');
      }
      toast.success('Login successful!');
    } catch (err) {
      console.error('Login error:', err);
      if (err.response) {
        console.error('Response error:', err.response.data);
        toast.error(err.response.data.message || 'Login failed');
      } else if (err.request) {
        console.error('Request error:', err.request);
        toast.error('Network error. Please check your connection.');
      } else {
        toast.error('An unexpected error occurred');
      }
    } finally {
      setloading(false);
    }
  };

  const oauthHandler = async () => {
    try {
      setloading(true);
      window.location.href = `${import.meta.env.VITE_API_URL}/auth/google`;
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="h-screen w-full bg-base-200 flex items-center justify-center relative overflow-hidden selection:bg-primary/30">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[60%] bg-primary/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[60%] bg-secondary/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-5xl mx-4 h-full max-h-[700px] bg-base-100 rounded-[3rem] shadow-2xl flex overflow-hidden border border-base-content/5 animate-in fade-in zoom-in duration-700">
        <div className="hidden lg:flex w-1/2 bg-primary relative p-12 flex-col justify-between text-primary-content overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
              backgroundSize: '32px 32px',
            }}
          ></div>

          <div className="relative z-10">
            <Link to="/" className="flex items-center gap-3 no-underline">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-lg">
                <span className="text-primary font-black text-xl">B</span>
              </div>
              <span className="text-2xl font-black tracking-tight">
                BringMeBack
              </span>
            </Link>
          </div>

          <div className="relative z-10 space-y-6">
            <h2 className="text-5xl font-black leading-tight tracking-tighter">
              Helping India <br />
              <span className="opacity-60 italic">recover</span> together.
            </h2>
            <p className="text-lg font-medium opacity-80 leading-relaxed max-w-md">
              Every item has a story, and every pet has a home. Join our
              community-driven network to help lost things find their way back.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <MapPin size={16} />
                </div>
                <span className="font-bold text-sm">
                  Location-based matching
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <Users size={16} />
                </div>
                <span className="font-bold text-sm">
                  Community-verified reports
                </span>
              </div>
            </div>
          </div>

          <div className="relative z-10 text-[10px] font-black uppercase tracking-widest opacity-40">
            © 2026 Social Impact Tech India
          </div>
        </div>

        <div className="w-full lg:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-base-100 overflow-y-auto custom-scrollbar">
          <div className="max-w-sm mx-auto w-full">
            <div className="mb-10 lg:hidden flex justify-center">
              <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
                <span className="text-primary-content font-black text-2xl">
                  B
                </span>
              </div>
            </div>

            <div className="text-left mb-8">
              <h3 className="text-3xl font-black text-base-content tracking-tighter">
                Sign In
              </h3>
              <p className="text-base-content/50 font-bold text-sm mt-1">
                Access your dashboard
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.15em] text-base-content/40 ml-1">
                  Email Address
                </label>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/30 group-focus-within:text-primary transition-colors">
                    <Mail size={18} />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-base-200/50 border border-base-content/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-primary focus:bg-base-100 transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-end ml-1">
                  <label className="text-[10px] font-black uppercase tracking-[0.15em] text-base-content/40">
                    Password
                  </label>
                  <Link
                    to="/forgot-password"
                    size="sm"
                    className="text-[10px] font-black text-primary uppercase tracking-wider hover:underline"
                  >
                    Forgot?
                  </Link>
                </div>
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/30 group-focus-within:text-primary transition-colors">
                    <Lock size={18} />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-base-200/50 border border-base-content/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-primary focus:bg-base-100 transition-all"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className={`w-full ${loading ? 'disable' : ''} bg-primary cursor-pointer text-primary-content py-4 rounded-2xl font-black text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 mt-4`}
              >
                Sign In
                <ArrowRight size={18} />
              </button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-base-content/5"></span>
              </div>
              <div className="relative flex justify-center text-[10px] uppercase font-black tracking-widest text-base-content/20 bg-base-100 px-4">
                Social Login
              </div>
            </div>

            <button
              type="button"
              onClick={() => oauthHandler()}
              className={`w-full ${loading ? 'disable' : ''} bg-base-100 cursor-pointer border border-base-content/10 py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:bg-base-200 transition-all active:scale-95`}
            >
              <Chrome size={20} className="text-primary" />
              Sign in with Google
            </button>

            <p className="text-center mt-8 text-sm font-bold text-base-content/50">
              New to BringMeBack?{' '}
              <Link to="/signup" className="text-primary hover:underline">
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
