import React from 'react';

const CategoryButton = ({ cat, filters, setFilters }) => {
  return (
    <div>
      {' '}
      <button
        key={cat.id}
        onClick={() => setFilters((f) => ({ ...f, category: cat.id }))}
        className={`flex cursor-pointer items-center gap-3 px-4 py-3.5 rounded-2xl text-[13px] font-bold transition-all
                        ${
                          filters.category === cat.id
                            ? 'bg-primary text-primary-content shadow-lg shadow-primary/20 scale-[1.02]'
                            : 'bg-transparent text-base-content/60 hover:bg-base-200'
                        }`}
      >
        <span
          className={`${filters.category === cat.id ? 'text-primary-content' : 'text-primary'}`}
        >
          {cat.icon}
        </span>
        {cat.label}
      </button>
    </div>
  );
};

export default CategoryButton;
