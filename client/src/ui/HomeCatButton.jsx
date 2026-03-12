import React from 'react';

const HomeCatButton = ({ cat }) => {
  return (
    <div>
      {' '}
      <button
        key={cat.name}
        className="flex flex-col items-center justify-center gap-4 p-8 bg-base-100 rounded-[2rem] border border-base-content/5 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5 transition-all group relative overflow-hidden"
      >
        <div
          className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:-rotate-3 duration-500 ${cat.lightColor}`}
        >
          <cat.icon className="w-8 h-8" />
        </div>
        <span className="font-black text-lg text-base-content">{cat.name}</span>
        <div className="absolute bottom-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500"></div>
      </button>
    </div>
  );
};

export default HomeCatButton;
