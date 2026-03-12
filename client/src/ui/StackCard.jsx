import React from 'react';

const StackCard = ({ stack, idx }) => {
  return (
    <div
      key={idx}
      className="bg-base-100 rounded-[2.5rem] p-8 border border-base-300 shadow-sm hover:shadow-md transition-all duration-500 group"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="p-3 bg-base-200 rounded-2xl group-hover:bg-primary/10 group-hover:scale-110 transition-all duration-300">
          <stack.icon
            className={`w-8 h-8 ${idx == 0 ? 'text-primary' : ''} ${idx == 1 ? 'text-accent' : ''} ${idx == 2 ? 'text-secondary' : ''} ${idx == 3 ? 'text-info' : ''}`}
          />
        </div>
        <h4 className="text-lg font-bold text-base-content tracking-tight">
          {stack.category}
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {stack.items.map((item, i) => (
          <span
            key={i}
            className="px-4 py-2 bg-base-200 text-base-content text-sm font-semibold rounded-xl border border-base-200 hover:bg-base-100 hover:border-primary/40 hover:text-primary hover:shadow-sm transition-all cursor-default"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default StackCard;
