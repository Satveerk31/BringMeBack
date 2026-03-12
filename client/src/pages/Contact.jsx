import React, { useContext, useEffect, useState } from 'react';
import {
  Mail,
  MessageSquare,
  Send,
  Github,
  Linkedin,
  MapPin,
  Clock,
  AlertCircle,
  CheckCircle2,
  Phone,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';
import appContext from '../context/UserAuth';
import axios from '../utils/axiosInstance';
import toast from 'react-hot-toast';

const App = () => {
  const { user } = useContext(appContext);
  const [formData, setFormData] = useState({
    name: user ? user.username : '',
    email: user ? user.email : '',
    subject: 'Technical Issue',
    message: '',
  });
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: user.username,
        email: user.email,
      }));
    }
    if (!user) {
      setFormData((prev) => ({
        ...prev,
        name: '',
        email: '',
      }));
    }
  }, [user]);

  const leaderInfo = {
    name: 'Akshra',
    email: 'akshradang@gmail.com',
    github: 'https://github.com/iakshra22',
    linkedin: 'https://www.linkedin.com/in/akshra-dang-aa0648321/',
    discord: 'https://discord.com/channels/@iakshra_22',
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/send/contact-message`,
        formData
      );
      if (res.status !== 200) throw new Error('Failed to send message');
      toast.success('Message sent successfully!');
      setStatus('success');
      setFormData({
        name: user ? user.username : '',
        email: user ? user.email : '',
        subject: 'Technical Issue',
        message: '',
      });
      setTimeout(() => setStatus('idle'), 3000);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send message');
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-(--color-base-100) selection:bg-(--color-primary)/20 font-sans pt-24">
      <div className="absolute top-0 left-0 w-full h-125 bg-linear-to-b from-(--color-primary)/5 to-transparent -z-10" />

      <div className="max-w-6xl mx-auto px-6 pt-24 pb-20">
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-6 duration-700">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-(--color-primary)/10 text-(--color-primary) rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            Support Center
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-(--color-base-content) tracking-tight mb-4">
            Get in <span className="text-(--color-primary)">Touch</span>
          </h1>
          <p className="text-lg text-(--color-base-muted) max-w-2xl mx-auto leading-relaxed">
            Have an issue with the platform or found a bug? Our team is here to
            help you 24/7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 animate-in fade-in slide-in-from-left-6 duration-700 delay-100">
            <div className="bg-(--color-base-300) rounded-[2.5rem] shadow-sm border border-(--color-base-200)/60 p-8 md:p-10 relative overflow-hidden">
              <h2 className="text-2xl font-bold text-(--color-base-content) mb-8 flex items-center gap-3">
                Send us a Message
                <div className="h-1 w-12 bg-(--color-primary) rounded-full" />
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-(--color-base-muted) uppercase tracking-widest ml-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      disabled={!!user}
                      placeholder="John Doe"
                      className="w-full px-5 py-4 bg-(--color-base-200) border-none rounded-2xl focus:ring-2 focus:ring-(--color-primary) outline-none transition-all font-medium text-(--color-base-content)"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-(--color-base-muted) uppercase tracking-widest ml-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      disabled={!!user}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className="w-full px-5 py-4 bg-(--color-base-200) border-none rounded-2xl focus:ring-2 focus:ring-(--color-primary) outline-none transition-all font-medium text-(--color-base-content)"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-(--color-base-muted) uppercase tracking-widest ml-1">
                    Subject
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-5 py-4 bg-(--color-base-200) border-none rounded-2xl focus:ring-2 focus:ring-(--color-primary) outline-none transition-all font-medium appearance-none cursor-pointer text-(--color-base-content)"
                  >
                    <option>Technical Issue</option>
                    <option>Account Support</option>
                    <option>Report Content</option>
                    <option>Feedback & Suggestions</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-(--color-base-muted) uppercase tracking-widest ml-1">
                    Describe the Issue
                  </label>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us exactly what happened..."
                    className="w-full px-5 py-4 bg-(--color-base-200) border-none rounded-2xl focus:ring-2 focus:ring-(--color-primary) outline-none transition-all font-medium resize-none text-(--color-base-content)"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending' || status === 'success'}
                  className={`w-full py-5 cursor-pointer rounded-4xl font-bold text-lg shadow-xl transition-all flex items-center justify-center gap-3 active:scale-[0.98] ${
                    status === 'success'
                      ? 'bg-(--color-success) text-(--color-success-content) shadow-(--color-success)/20'
                      : 'bg-(--color-primary) text-(--color-primary-content) shadow-(--color-primary)/20 hover:brightness-110'
                  }`}
                >
                  {status === 'sending' ? (
                    <div className="animate-spin h-6 w-6 border-4 border-current border-t-transparent rounded-full" />
                  ) : status === 'success' ? (
                    <>
                      <CheckCircle2 className="w-6 h-6" />
                      Email Client Opened!
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>

              {status === 'error' && (
                <div className="mt-4 p-4 bg-(--color-error)/10 text-(--color-error) rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Something went wrong. Please try again.
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6 animate-in fade-in slide-in-from-right-6 duration-700 delay-200">
            <div className="bg-(--color-base-content) rounded-[2.5rem] p-8 text-(--color-base-100) relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-125 transition-transform duration-500">
                <MessageSquare className="w-32 h-32 text-current" />
              </div>

              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>

                <div className="space-y-6">
                  <a
                    href={`mailto:${leaderInfo.email}`}
                    className="flex items-center gap-5 group/item"
                  >
                    <div className="w-12 h-12 bg-(--color-base-100)/10 rounded-2xl flex items-center justify-center group-hover/item:bg-(--color-primary) transition-colors">
                      <Mail className="w-6 h-6 text-(--color-primary)/60 group-hover/item:text-(--color-primary-content)" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-(--color-base-muted) uppercase tracking-widest">
                        Team Leader Email
                      </p>
                      <p className="font-semibold text-(--color-base-100)">
                        {leaderInfo.email}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-(--color-base-100)/10 rounded-2xl flex items-center justify-center">
                      <Clock className="w-6 h-6 text-(--color-primary)/60" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-(--color-base-muted) uppercase tracking-widest">
                        Availability
                      </p>
                      <p className="font-semibold text-(--color-base-100)">
                        Mon - Fri, 9am - 6pm IST
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-(--color-base-100)/10 rounded-2xl flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-(--color-primary)/60" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-(--color-base-muted) uppercase tracking-widest">
                        Office Location
                      </p>
                      <p className="font-semibold text-(--color-base-100)">
                        B.Tech CSE BFCET, Bathinda
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 pt-8 border-t border-(--color-base-100)/10 flex items-center justify-between">
                  <p className="text-sm text-(--color-base-muted) font-medium">
                    Follow Team Leader:
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href={leaderInfo.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 bg-(--color-base-100)/5 rounded-lg hover:bg-(--color-base-100)/20 transition-all"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a
                      href={leaderInfo.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 bg-(--color-base-100)/5 rounded-lg hover:bg-(--color-base-100)/20 transition-all"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href={leaderInfo.discord}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 bg-(--color-base-100)/5 rounded-lg hover:bg-(--color-base-100)/20 transition-all text-[#5865F2]"
                    >
                      <MessageSquare className="w-5 h-5 fill-current" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-(--color-base-300) rounded-[2.5rem] border border-(--color-base-200)/60 p-8 shadow-sm">
              <h4 className="text-lg font-bold text-(--color-base-content) mb-4">
                Common Issues
              </h4>
              <ul className="space-y-4">
                {[
                  'Lost item verification help',
                  'Photo upload failure',
                  'Account recovery request',
                  'Inaccurate location markers',
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-(--color-base-muted) text-sm group cursor-pointer hover:text-(--color-primary) transition-colors"
                  >
                    <ArrowRight className="w-4 h-4 text-(--color-base-muted) group-hover:text-(--color-primary) transition-all group-hover:translate-x-1" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
