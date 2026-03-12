import React, { useState, useContext, useEffect } from 'react';
import { Link } from 'react-router-dom';
import appContext from '../context/UserAuth';
import axios from '../utils/axiosInstance';
import toast from 'react-hot-toast';
import {
  Mail,
  Lock,
  User,
  Image as ImageIcon,
  ArrowRight,
  CheckCircle2,
  Chrome,
  ShieldCheck,
  Zap,
  ArrowLeft,
  KeyRound,
} from 'lucide-react';

const Signup = () => {
  const { navigate, setuser } = useContext(appContext);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(0);

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    avatarUrl: '',
    password: '',
  });

  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, avatarUrl: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    if (element.nextSibling && element.value !== '') {
      element.nextSibling.focus();
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/otp/send/signup-otp`,
        {
          email: formData.email,
        }
      );

      if (res.data) {
        toast.success('OTP sent to your email!');
        setStep(2);
        setTimer(30);
      }
    } catch (err) {
      console.error('OTP send error:', err);
      if (err.response) {
        toast.error(err.response.data.message || 'Failed to send OTP');
      } else {
        toast.error('Network error. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    const otpString = otp.join('');

    if (otpString.length !== 6) {
      toast.error('Please enter complete OTP');
      return;
    }

    setLoading(true);

    try {
      const verifyRes = await axios.post(
        `${import.meta.env.VITE_API_URL}/otp/verify/signup-otp`,
        {
          email: formData.email,
          otp: otpString,
        }
      );

      if (verifyRes.data) {
        toast.success('OTP verified successfully!');
        const signupRes = await axios.post(
          `${import.meta.env.VITE_API_URL}/user/auth/signup`,
          {
            username: formData.username,
            email: formData.email,
            password: formData.password,
            avatarUrl: formData.avatarUrl,
          },
          { withCredentials: true }
        );

        if (signupRes.data) {
          setuser(signupRes.data.user);
          localStorage.setItem('user', JSON.stringify(signupRes.data.user));
          toast.success('Account created successfully!');
          navigate('/');
        }
      }
    } catch (err) {
      console.error('Verification/Signup error:', err);
      if (err.response) {
        toast.error(err.response.data.message || 'Verification failed');
      } else {
        toast.error('Network error. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let interval = null;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timer]);

  return (
    <div className="h-screen w-full bg-base-100 flex items-center justify-center relative overflow-hidden selection:bg-primary/30">
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-secondary/10 rounded-full blur-[140px] rotate-12"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[140px]"></div>
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        ></div>
      </div>

      <div className="w-full max-w-6xl mx-4 h-full max-h-[850px] md:max-h-[750px] bg-base-100 rounded-[3rem] shadow-2xl flex flex-col lg:flex-row-reverse overflow-hidden border border-base-content/5 animate-in slide-in-from-bottom-8 duration-700">
        <div className="hidden lg:flex w-5/12 bg-base-200 relative p-12 flex-col justify-center overflow-hidden">
          <div className="relative z-10 space-y-10">
            <div className="inline-flex p-3 rounded-2xl bg-primary/10 text-primary mb-2">
              <Zap size={32} strokeWidth={2.5} />
            </div>

            <h2 className="text-4xl font-black text-base-content tracking-tighter leading-[1.1]">
              Be the hero your <br />
              <span className="text-primary">neighborhood</span> needs.
            </h2>

            <div className="space-y-6">
              {[
                {
                  title: 'Instant Alerts',
                  desc: 'Get notified the moment something is found near you.',
                  icon: <ArrowRight size={16} />,
                },
                {
                  title: 'Verified Identity',
                  desc: 'We ensure all community members are real and trusted.',
                  icon: <ShieldCheck size={16} />,
                },
                {
                  title: 'Direct Contact',
                  desc: 'Encrypted chat to coordinate safe item returns.',
                  icon: <CheckCircle2 size={16} />,
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 group">
                  <div className="mt-1 w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-content transition-colors">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-black text-sm text-base-content">
                      {item.title}
                    </h4>
                    <p className="text-xs font-medium text-base-content/50 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full lg:w-7/12 p-8 md:p-14 flex flex-col bg-base-100 overflow-y-auto custom-scrollbar">
          <div className="max-w-md mx-auto w-full py-4 relative">
            {step === 1 ? (
              <div className="animate-in fade-in slide-in-from-left-4 duration-500">
                <header className="mb-10 text-left">
                  <h1 className="text-4xl font-black text-base-content tracking-tighter">
                    Create Account
                  </h1>
                  <p className="text-base-content/50 font-bold text-sm mt-2">
                    Already have one?{' '}
                    <Link
                      to="/login"
                      className="text-primary hover:underline underline-offset-4"
                    >
                      Sign In
                    </Link>
                  </p>
                </header>

                <form onSubmit={handleSendOtp} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-base-content/30 ml-1">
                      Username
                    </label>
                    <div className="relative group">
                      <User
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/30 group-focus-within:text-primary transition-colors"
                        size={18}
                      />
                      <input
                        name="username"
                        type="text"
                        onChange={handleChange}
                        placeholder="Enter your username"
                        className="w-full bg-base-200/50 border border-base-content/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-primary focus:bg-base-100 transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-base-content/30 ml-1">
                      Email
                    </label>
                    <div className="relative group">
                      <Mail
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/30 group-focus-within:text-primary transition-colors"
                        size={18}
                      />
                      <input
                        name="email"
                        type="email"
                        onChange={handleChange}
                        placeholder="Email address"
                        className="w-full bg-base-200/50 border border-base-content/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-primary focus:bg-base-100 transition-all"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-base-content/30 ml-1">
                      Profile Picture (Optional)
                    </label>
                    <div className="relative group">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="avatar-upload"
                      />
                      <label
                        htmlFor="avatar-upload"
                        className="w-full bg-base-200/50 border border-base-content/5 rounded-2xl py-4 px-4 text-sm font-bold hover:border-primary hover:bg-base-100 transition-all cursor-pointer flex items-center gap-3"
                      >
                        {formData.avatarUrl ? (
                          <>
                            <img
                              src={formData.avatarUrl}
                              alt="Avatar preview"
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            <span className="text-base-content/70">
                              Image selected
                            </span>
                          </>
                        ) : (
                          <>
                            <ImageIcon
                              className="text-base-content/30"
                              size={18}
                            />
                            <span className="text-base-content/40">
                              Upload profile picture
                            </span>
                          </>
                        )}
                      </label>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-base-content/30 ml-1">
                      Password
                    </label>
                    <div className="relative group">
                      <Lock
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/30 group-focus-within:text-primary transition-colors"
                        size={18}
                      />
                      <input
                        name="password"
                        type="password"
                        onChange={handleChange}
                        placeholder="••••••••"
                        className="w-full bg-base-200/50 border border-base-content/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-primary focus:bg-base-100 transition-all"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary cursor-pointer text-primary-content py-4 rounded-2xl font-black text-sm shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-2 mt-4"
                  >
                    {loading ? 'Sending OTP...' : 'Continue to Verify'}
                    <ArrowRight size={18} />
                  </button>
                </form>

                <div className="mt-8">
                  <div className="relative flex justify-center text-[10px] uppercase font-black tracking-widest text-base-content/20 bg-base-100 px-4 mb-4">
                    Or use
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      (window.location.href = `${import.meta.env.VITE_API_URL}/auth/google`)
                    }
                    className="w-full bg-base-100 cursor-pointer border border-base-content/10 py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-3 hover:bg-base-200 transition-all"
                  >
                    <Chrome size={20} className="text-primary" />
                    Sign up with Google
                  </button>
                </div>
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                <button
                  onClick={() => setStep(1)}
                  className="flex items-center cursor-pointer gap-2 text-xs font-black uppercase tracking-widest text-primary mb-8 hover:opacity-70 transition-opacity"
                >
                  <ArrowLeft size={16} /> Change Details
                </button>

                <header className="mb-8">
                  <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                    <KeyRound size={28} />
                  </div>
                  <h1 className="text-4xl font-black text-base-content tracking-tighter">
                    Verify Email
                  </h1>
                  <p className="text-base-content/50 font-bold text-sm mt-3 leading-relaxed">
                    We've sent a 6-digit verification code to <br />
                    <span className="text-base-content">{formData.email}</span>
                  </p>
                </header>

                <form onSubmit={handleVerifyOtp} className="space-y-8">
                  <div className="flex justify-between gap-2">
                    {otp.map((data, index) => (
                      <input
                        key={index}
                        type="text"
                        maxLength="1"
                        className="w-12 h-14 md:w-14 md:h-16 bg-base-200 border border-base-content/5 rounded-xl text-center text-xl font-black focus:border-primary focus:bg-base-100 focus:outline-none transition-all"
                        value={data}
                        onChange={(e) => handleOtpChange(e.target, index)}
                        onFocus={(e) => e.target.select()}
                      />
                    ))}
                  </div>

                  <div className="space-y-4">
                    <button
                      type="submit"
                      disabled={loading || otp.join('').length < 6}
                      className="w-full bg-primary text-primary-content py-5 rounded-2xl font-black text-sm shadow-xl shadow-primary/20 hover:shadow-primary/40 active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-2"
                    >
                      {loading ? 'Verifying...' : 'Verify & Create Account'}
                      <CheckCircle2 size={18} />
                    </button>

                    <div className="text-center">
                      {timer > 0 ? (
                        <p className="text-[10px] font-black uppercase tracking-widest text-base-content/30">
                          Resend code in{' '}
                          <span className="text-primary">{timer}s</span>
                        </p>
                      ) : (
                        <button
                          type="button"
                          onClick={handleSendOtp}
                          className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline"
                        >
                          Resend Verification Code
                        </button>
                      )}
                    </div>
                  </div>
                </form>
              </div>
            )}

            <p className="text-[10px] text-center text-base-content/40 font-bold leading-relaxed px-6 mt-10">
              By joining BringMeBack, you agree to our{' '}
              <span className="text-primary cursor-pointer">Terms</span> and{' '}
              <span className="text-primary cursor-pointer">
                Privacy Policy
              </span>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;
