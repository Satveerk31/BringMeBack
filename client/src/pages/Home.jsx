import React, { useContext } from 'react';
import appContext from '../context/UserAuth';
import { Search, PlusCircle, ArrowRight } from 'lucide-react';
import { categories, steps } from '../assets/assets';
import HomeCatButton from '../ui/HomeCatButton';
import StepCard from '../ui/StepCard';

const Home = () => {
  const { navigate } = useContext(appContext);

  return (
    <div className="bg-base-100 min-h-screen selection:bg-primary/30">
      <section className="relative pt-32 pb-20 md:pt-52 md:pb-40 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/10 rounded-full blur-[120px]"></div>
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03]"
            style={{
              backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-8xl font-black text-base-content tracking-tighter leading-[0.95] mb-8">
            Lost it? <span className="text-primary italic">Find</span> it.
            <br />
            Found it? <span className="text-secondary italic">Return</span> it.
          </h1>

          <p className="text-lg md:text-xl text-base-content/60 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
            BringMeBack is India’s most trusted community-driven platform for
            recovering lost pets and valuables. Local matching for a local
            impact.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <button
              onClick={() => navigate('/add-item')}
              className="w-full cursor-pointer sm:w-auto px-10 py-5 bg-primary text-primary-content rounded-2xl md:rounded-full font-black text-lg shadow-2xl shadow-primary/30 hover:-translate-y-1 hover:shadow-primary/40 active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              <PlusCircle size={24} />
              Report Lost Item
            </button>
            <button
              onClick={() => navigate('/browse')}
              className="w-full cursor-pointer sm:w-auto px-10 py-5 bg-base-200 text-base-content rounded-2xl md:rounded-full font-black text-lg hover:bg-base-300 active:scale-95 transition-all flex items-center justify-center gap-3 border border-base-content/5 shadow-lg"
            >
              <Search size={24} />
              Browse Nearby
            </button>
          </div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-base-content mb-4 tracking-tight">
            Browse by Category
          </h2>
          <p className="text-base-content/50 font-medium">
            Click to find items lost or found in specific categories
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <HomeCatButton key={cat.name} cat={cat} />
          ))}
        </div>
      </section>

      <section className="py-24 px-6 bg-base-content text-base-100 rounded-[3rem] mx-4 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-20 opacity-10 pointer-events-none">
          <Search size={400} />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <span className="text-primary font-black uppercase tracking-widest text-sm">
              The Recovery Blueprint
            </span>
            <h2 className="text-4xl md:text-5xl font-black mt-4">
              Simple, fast, and secure.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-16">
            {steps.map((step, idx) => (
              <StepCard key={idx} step={step} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-10">
          <h2 className="text-5xl md:text-7xl font-black text-base-content tracking-tighter leading-none">
            Join the movement <br />
            of <span className="text-primary">Kindness.</span>
          </h2>
          <p className="text-xl text-base-content/60 font-medium max-w-xl mx-auto">
            Whether you've lost hope or found a treasure, we're here to bridge
            the gap. Start helping your community today.
          </p>
          <div className="pt-4">
            <button
              onClick={() => navigate('/browse')}
              className="group cursor-pointer relative inline-flex items-center gap-4 px-14 py-7 bg-primary text-primary-content rounded-full font-black text-2xl shadow-3xl shadow-primary/40 hover:shadow-primary/60 transition-all hover:scale-105"
            >
              Explore Nearby
              <div className="bg-white/20 p-2 rounded-full group-hover:translate-x-2 transition-transform">
                <ArrowRight size={24} />
              </div>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
