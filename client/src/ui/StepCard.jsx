import React from 'react';

const StepCard = ({ step, idx }) => {
  return (
    <div>
      {' '}
      <div key={idx} className="flex flex-col space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-primary text-primary-content rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
            <step.icon className="w-7 h-7" />
          </div>
          <span className="text-primary font-black opacity-40 text-sm tracking-tighter">
            {step.tag}
          </span>
        </div>
        <h3 className="text-2xl font-black">{step.title}</h3>
        <p className="text-base-100/60 leading-relaxed font-medium text-lg">
          {step.desc}
        </p>
      </div>
    </div>
  );
};

export default StepCard;
