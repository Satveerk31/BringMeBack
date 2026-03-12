import React from 'react';
import { MapPin, Box, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ItemCard = ({ item, idx }) => {
  return (
    <div
      key={item._id}
      style={{ animationDelay: `${idx * 50}ms` }}
      className="group bg-base-100 rounded-[2.5rem] border border-base-200 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.08)] transition-all duration-500 overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-4"
    >
      <div className="relative h-56 overflow-hidden bg-base-200">
        {item.images?.[0] ? (
          <img
            src={item.images[0]}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-base-200 text-base-content/20">
            <Box size={48} strokeWidth={1} />
          </div>
        )}

        <div className="absolute top-5 right-5 flex flex-col gap-2">
          <span
            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl backdrop-blur-md
                            ${item.status === 'lost' ? 'bg-error/90 text-white' : 'bg-success/90 text-white'}`}
          >
            {item.status}
          </span>
        </div>

        <div className="absolute bottom-5 left-5">
          <span className="px-3 py-1.5 rounded-lg bg-base-100/90 backdrop-blur-sm text-[9px] font-black text-base-content uppercase tracking-widest border border-base-200 shadow-sm">
            {item.category}
          </span>
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-xl font-black text-base-content mb-2 line-clamp-1 group-hover:text-primary transition-colors duration-300">
          {item.title}
        </h3>
        <p className="text-sm text-base-content/60 font-medium line-clamp-2 leading-relaxed mb-8">
          {item.description ||
            'A community report filed near your location. Details are available on the full view.'}
        </p>

        <div className="mt-auto space-y-4 pt-6 border-t border-base-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-[11px] font-bold text-base-content/40">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Clock size={12} />
              </div>
              <span>
                {new Date(item.lostDate || item.foundDate).toLocaleDateString(
                  undefined,
                  {
                    month: 'short',
                    day: 'numeric',
                  }
                )}
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-[11px] font-bold text-base-content/40 max-w-[140px]">
              <MapPin size={12} className="text-primary shrink-0" />
              <span className="truncate">
                Near {item.location.coordinates.join(', ')}{' '}
              </span>
            </div>
          </div>
        </div>

        <Link
          to={`/item/${item._id}`}
          className="mt-8 w-full py-4 bg-neutral group-hover:bg-primary text-neutral-content rounded-2xl font-black text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-3 shadow-lg shadow-base-200 group-hover:shadow-primary/20"
        >
          View Details
          <ArrowRight
            size={16}
            className="group-hover:translate-x-1 transition-transform"
          />
        </Link>
      </div>
    </div>
  );
};

export default ItemCard;
