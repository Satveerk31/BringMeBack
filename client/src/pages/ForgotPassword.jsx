import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from '../utils/axiosInstance';
import toast from 'react-hot-toast';
import {
  Mail,
  Lock,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  KeyRound,
  Loader2,
  CheckCircle2,
} from 'lucide-react';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [timer, setTimer] = useState(0);

  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email');
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/otp/send/reset-otp`,
        { email }
      );
      if (res.status === 200) {
        toast.success('OTP sent to your email!');
        setStep(2);
        setTimer(30);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (timer > 0) return;
    setLoading(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/otp/send/reset-otp`,
        { email }
      );
      if (res.status === 200) {
        toast.success('OTP resent!');
        setTimer(30);
        setOtp(['', '', '', '', '', '']);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to resend OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return;
    const newOtp = [
      ...otp.map((d, idx) => (idx === index ? element.value : d)),
    ];
    setOtp(newOtp);

    if (element.value !== '' && element.nextSibling) {
      element.nextSibling.focus();
    }
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === 'Backspace' && !otp[index] && e.target.previousSibling) {
      e.target.previousSibling.focus();
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    const otpString = otp.join('');

    if (otpString.length !== 6) {
      toast.error('Please enter the complete OTP');
      return;
    }
    if (!newPassword || newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/otp/verify/reset-otp`,
        { oldEmail: email, newPassword, otp: otpString }
      );
      if (res.status === 200) {
        toast.success('Password reset successfully!');
        navigate('/login');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to reset password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-full bg-base-200 flex items-center justify-center relative overflow-hidden selection:bg-primary/30">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[60%] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[60%] bg-secondary/10 rounded-full blur-[120px]" />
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
          />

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
              Reset your
              <br />
              <span className="opacity-60 italic">password</span> safely.
            </h2>
            <p className="text-lg font-medium opacity-80 leading-relaxed max-w-md">
              Don't worry — it happens to the best of us. We'll send a
              verification code to your email so you can get back in.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <ShieldCheck size={16} />
                </div>
                <span className="font-bold text-sm">
                  Secure OTP verification
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <KeyRound size={16} />
                </div>
                <span className="font-bold text-sm">
                  Encrypted password reset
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

            <div className="flex items-center gap-3 mb-8">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                  step >= 1
                    ? 'bg-primary text-primary-content'
                    : 'bg-base-200 text-base-content/30'
                }`}
              >
                {step > 1 ? <CheckCircle2 size={16} /> : '1'}
              </div>
              <div
                className={`flex-1 h-0.5 rounded-full transition-all ${
                  step > 1 ? 'bg-primary' : 'bg-base-200'
                }`}
              />
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black transition-all ${
                  step >= 2
                    ? 'bg-primary text-primary-content'
                    : 'bg-base-200 text-base-content/30'
                }`}
              >
                2
              </div>
            </div>

            {step === 1 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="text-left mb-8">
                  <h3 className="text-3xl font-black text-base-content tracking-tighter">
                    Forgot Password
                  </h3>
                  <p className="text-base-content/50 font-bold text-sm mt-1">
                    Enter your email to receive a reset code
                  </p>
                </div>

                <form onSubmit={handleSendOtp} className="space-y-5">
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
                        className="w-full bg-base-200/50 border border-base-content/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-primary focus:bg-base-100 transition-all text-base-content placeholder:text-base-content/30"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary text-primary-content py-4 rounded-2xl font-black text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50 cursor-pointer"
                  >
                    {loading ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <>
                        Send Reset Code
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>
                </form>

                <p className="text-center mt-8 text-sm font-bold text-base-content/50">
                  Remember your password?{' '}
                  <Link to="/login" className="text-primary hover:underline">
                    Sign in
                  </Link>
                </p>
              </div>
            )}

            {step === 2 && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="text-left mb-8">
                  <h3 className="text-3xl font-black text-base-content tracking-tighter">
                    Reset Password
                  </h3>
                  <p className="text-base-content/50 font-bold text-sm mt-1">
                    Enter the code sent to{' '}
                    <span className="text-primary">{email}</span>
                  </p>
                </div>

                <form onSubmit={handleResetPassword} className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.15em] text-base-content/40 ml-1">
                      Verification Code
                    </label>
                    <div className="flex gap-2 justify-between">
                      {otp.map((digit, index) => (
                        <input
                          key={index}
                          type="text"
                          maxLength="1"
                          value={digit}
                          onChange={(e) => handleOtpChange(e.target, index)}
                          onKeyDown={(e) => handleOtpKeyDown(e, index)}
                          onFocus={(e) => e.target.select()}
                          className="w-full aspect-square max-w-[52px] bg-base-200/50 border border-base-content/5 rounded-xl text-center text-xl font-black focus:outline-none focus:border-primary focus:bg-base-100 transition-all text-base-content"
                        />
                      ))}
                    </div>
                    <div className="flex items-center justify-between mt-2 ml-1">
                      <button
                        type="button"
                        onClick={handleResendOtp}
                        disabled={timer > 0 || loading}
                        className={`text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
                          timer > 0
                            ? 'text-base-content/20'
                            : 'text-primary hover:underline'
                        }`}
                      >
                        {timer > 0 ? `Resend in ${timer}s` : 'Resend Code'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setStep(1);
                          setOtp(['', '', '', '', '', '']);
                        }}
                        className="text-[10px] font-black uppercase tracking-wider text-base-content/30 hover:text-base-content/60 transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <ArrowLeft size={12} />
                        Change email
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.15em] text-base-content/40 ml-1">
                      New Password
                    </label>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/30 group-focus-within:text-primary transition-colors">
                        <Lock size={18} />
                      </div>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="Min. 6 characters"
                        className="w-full bg-base-200/50 border border-base-content/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-primary focus:bg-base-100 transition-all text-base-content placeholder:text-base-content/30"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.15em] text-base-content/40 ml-1">
                      Confirm Password
                    </label>
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/30 group-focus-within:text-primary transition-colors">
                        <Lock size={18} />
                      </div>
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter password"
                        className="w-full bg-base-200/50 border border-base-content/5 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:outline-none focus:border-primary focus:bg-base-100 transition-all text-base-content placeholder:text-base-content/30"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary text-primary-content py-4 rounded-2xl font-black text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-50 cursor-pointer"
                  >
                    {loading ? (
                      <Loader2 size={18} className="animate-spin" />
                    ) : (
                      <>
                        Reset Password
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>
                </form>

                <p className="text-center mt-8 text-sm font-bold text-base-content/50">
                  Remember your password?{' '}
                  <Link to="/login" className="text-primary hover:underline">
                    Sign in
                  </Link>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
