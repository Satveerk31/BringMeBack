import React from 'react';

const TabButton = ({ tab, active, onClick, items }) => {
  return (
    <button
      key={tab.key}
      onClick={onClick}
      className={`px-4 py-2 rounded-lg transition-all cursor-pointer ${
        active
          ? 'bg-base-100 text-base-content shadow-sm'
          : 'text-base-content/40 hover:text-base-content/70'
      }`}
    >
      {tab.label}
      {tab.key === 'all' && items.length > 0 && (
        <span className="ml-1.5 text-xs text-base-content/30">
          {items.length}
        </span>
      )}
    </button>
  );
};

export default TabButton;
