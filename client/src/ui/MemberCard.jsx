import React from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Layers,
  MessageSquare,
  GraduationCap,
} from 'lucide-react';

const MemberCard = ({ member, idx }) => {
  return (
    <div
      key={idx}
      className={`bg-base-100 rounded-[2rem] p-8 border border-base-300 shadow-sm transition-all hover:shadow-xl hover:-translate-y-2 relative overflow-hidden group animate-in fade-in slide-in-from-bottom-4 duration-700 delay-${idx * 100} ${member.isLeader ? 'ring-2 ring-primary ring-offset-base-200 ring-offset-4' : ''}`}
    >
      {member.isLeader && (
        <div className="absolute top-0 right-0 bg-primary text-primary-content px-4 py-1 rounded-bl-2xl text-[10px] font-bold uppercase tracking-widest z-10">
          Leader
        </div>
      )}

      <div className="w-16 h-16 bg-base-200 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors duration-300">
        <GraduationCap
          className={`w-8 h-8 ${member.isLeader ? 'text-primary' : 'text-base-content/40'}`}
        />
      </div>

      <h3 className="text-xl font-bold text-base-content mb-1">
        {member.name}
      </h3>
      <p className="text-primary text-sm font-semibold mb-4">{member.role}</p>

      <div className="space-y-3 mb-8">
        <div className="flex items-center gap-2 text-base-content/70 text-sm">
          <Mail className="w-4 h-4 shrink-0" />
          <span className="truncate">{member.email}</span>
        </div>
        <div className="flex items-center gap-2 text-base-content/70 text-sm">
          <Layers className="w-4 h-4 shrink-0" />
          <span>{member.class}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-6 border-t border-base-200">
        {member ? (
          <>
            <a
              href={member.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-neutral text-neutral-content rounded-lg hover:bg-neutral/80 transition-all hover:scale-110"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={member.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-primary text-primary-content rounded-lg hover:brightness-90 transition-all hover:scale-110"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={member.discord}
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-secondary text-secondary-content rounded-lg hover:opacity-90 transition-all hover:scale-110"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
          </>
        ) : (
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-base-300 rounded-full animate-pulse" />
            <span className="text-[10px] font-bold text-base-content/40 uppercase tracking-widest">
              Active Contributor
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default MemberCard;
