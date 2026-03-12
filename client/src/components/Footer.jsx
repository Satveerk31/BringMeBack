import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { links, socials } from '../assets/assets';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-base-200 mt-12 rounded-t-[2rem] px-6 md:px-12 py-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10">
          <div className="space-y-4 max-w-xs">
            <Link to="/" className="flex items-center no-underline">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center mr-3 bg-primary shadow-lg shadow-primary/20">
                <span className="text-primary-content font-black text-lg">
                  B
                </span>
              </div>
              <span className="text-base-content text-xl font-black tracking-tight">
                BringMe<span className="text-primary">Back</span>
              </span>
            </Link>
            <p className="text-base-content/50 text-sm font-medium leading-relaxed">
              India's trusted recovery network for lost pets and items.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-10 md:gap-20">
            <div className="space-y-4">
              <h4 className="text-base-content font-black uppercase text-[10px] tracking-[0.2em] opacity-40">
                Links
              </h4>
              <nav className="flex flex-col gap-3">
                {links.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="text-sm font-bold text-base-content/60 hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-4">
              <h4 className="text-base-content font-black uppercase text-[10px] tracking-[0.2em] opacity-40">
                Social
              </h4>
              <div className="flex gap-3">
                {socials.map((social, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label={social.label}
                    className="w-10 h-10 rounded-xl bg-base-100 border border-base-content/5 flex items-center justify-center text-base-content/40 hover:text-primary hover:border-primary/20 transition-all shadow-sm"
                  >
                    <social.icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-base-content/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-black uppercase tracking-widest text-base-content/30">
            © {currentYear} BringMeBack India
          </p>
          <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-base-content/30">
            Made with{' '}
            <Heart
              size={12}
              className="text-primary fill-primary animate-pulse"
            />{' '}
            in India
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
