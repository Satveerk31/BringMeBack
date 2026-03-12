import React from 'react';
import { Globe, Cpu, Terminal, ArrowRight } from 'lucide-react';
import { teamMembers, techStack } from '../assets/assets';
import MemberCard from '../ui/MemberCard';
import StackCard from '../ui/StackCard';

const About = () => {
  return (
    <div className="min-h-screen selection:bg-primary/20 pb-20 font-sans pt-20">
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-primary/5 to-transparent -z-10" />

      <section className="pt-24 pb-16 px-6 max-w-6xl mx-auto text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            <Globe className="w-3.5 h-3.5" />
            Project Insight
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-base-content tracking-tight mb-6">
            Meet the <span className="text-primary">Creators</span>
          </h1>
          <p className="text-lg text-base-content/70 max-w-2xl mx-auto leading-relaxed">
            A passionate team of developers building the next generation of
            community-driven solutions with a modern, high-performance tech
            stack.
          </p>
        </div>
      </section>

      <section className="px-6 max-w-6xl mx-auto mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, idx) => (
            <MemberCard key={idx} member={member} idx={idx} />
          ))}
        </div>
      </section>

      <section className="tech-section px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 animate-in fade-in slide-in-from-left-4 duration-700">
          <div>
            <h2 className="text-3xl font-bold text-base-content">
              Technical Architecture
            </h2>
            <p className="text-base-content/60 mt-2">
              Engineered with performance, security, and scalability in mind.
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-base-100 border border-base-300 rounded-xl shadow-sm">
            <Terminal className="w-4 h-4 text-base-content/40" />
            <span className="text-xs font-mono text-base-content font-bold tracking-tighter">
              pnpm monorepo
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {techStack.map((stack, idx) => (
            <StackCard key={idx} stack={stack} idx={idx} />
          ))}
        </div>

        <div className="p-10 bg-neutral rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative group">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent" />

          <div className="relative z-10 text-center md:text-left space-y-2">
            <h5 className="text-neutral-content font-bold text-2xl flex items-center justify-center md:justify-start gap-2">
              Modern Tooling{' '}
              <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
            </h5>
            <p className="text-neutral-content/60 text-sm max-w-md">
              Leveraging containerization with Docker and streamlined task
              management with Concurrently for a robust development workflow.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 relative z-10">
            <div className="px-5 py-2.5 bg-neutral-content/10 backdrop-blur-md border border-neutral-content/10 rounded-2xl flex items-center gap-2 hover:bg-neutral-content/20 transition-colors">
              <Globe className="w-4 h-4 text-info" />
              <span className="text-neutral-content text-xs font-bold uppercase tracking-widest">
                Vercel
              </span>
            </div>
            <div className="px-5 py-2.5 bg-neutral-content/10 backdrop-blur-md border border-neutral-content/10 rounded-2xl flex items-center gap-2 hover:bg-neutral-content/20 transition-colors">
              <Globe className="w-4 h-4 text-accent" />
              <span className="text-neutral-content text-xs font-bold uppercase tracking-widest">
                Render
              </span>
            </div>
            <div className="px-5 py-2.5 bg-neutral-content/10 backdrop-blur-md border border-neutral-content/10 rounded-2xl flex items-center gap-2 hover:bg-neutral-content/20 transition-colors">
              <Cpu className="w-4 h-4 text-error" />
              <span className="text-neutral-content text-xs font-bold uppercase tracking-widest">
                Concurrently
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
