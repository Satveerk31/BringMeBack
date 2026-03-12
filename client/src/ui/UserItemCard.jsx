import React from 'react';
import { Clock, MapPin, Package, Trash2, Loader2 } from 'lucide-react';

const UserItemCard = ({
  item,
  handleToggleRecovered,
  handleDeleteItem,
  deletingId,
}) => {
  return (
    <div
      key={item._id}
      className="bg-base-100 border border-base-content/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-base-content/10 transition-all group"
    >
      <div className="flex flex-col sm:flex-row">
        <div className="sm:w-52 h-44 sm:h-auto relative overflow-hidden shrink-0 bg-base-200">
          {item.images && item.images.length > 0 ? (
            <img
              src={item.images[0]}
              alt={item.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-base-content/10">
              <Package className="w-10 h-10" />
            </div>
          )}
          <div
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wide backdrop-blur-md ${
              item.status === 'lost'
                ? 'bg-error/90 text-error-content'
                : 'bg-success/90 text-success-content'
            }`}
          >
            {item.status}
          </div>
        </div>

        <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="text-lg font-bold text-base-content truncate">
                {item.title}
              </h3>
              <span className="flex items-center gap-1 text-xs text-base-content/30 shrink-0">
                <Clock className="w-3 h-3" />
                {new Date(item.createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            </div>

            <p className="text-base-content/50 text-sm line-clamp-2 leading-relaxed mb-3">
              {item.description}
            </p>

            <div className="flex items-center gap-1.5 text-xs font-medium text-base-content/40">
              <MapPin className="w-3.5 h-3.5 text-primary/60" />
              {typeof item.location === 'object' && item.location?.coordinates
                ? `${item.location.coordinates[1].toFixed(4)}, ${item.location.coordinates[0].toFixed(4)}`
                : item.location || 'Location not available'}
            </div>
          </div>

          <div className="flex items-center justify-between mt-5 pt-4 border-t border-base-content/5">
            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  handleToggleRecovered(item._id, item.isRecovered)
                }
                className={`relative w-11 h-6 rounded-full transition-colors duration-300 cursor-pointer ${
                  item.isRecovered ? 'bg-success' : 'bg-base-content/15'
                }`}
              >
                <div
                  className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-300 ${
                    item.isRecovered ? 'translate-x-5' : ''
                  }`}
                />
              </button>
              <span
                className={`text-xs font-bold ${
                  item.isRecovered ? 'text-success' : 'text-base-content/40'
                }`}
              >
                {item.isRecovered ? 'Recovered' : 'Not recovered'}
              </span>
            </div>

            <button
              onClick={() => handleDeleteItem(item._id)}
              disabled={deletingId === item._id}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-base-content/30 hover:text-error hover:bg-error/10 transition-all cursor-pointer disabled:opacity-50"
              title="Delete item"
            >
              {deletingId === item._id ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Trash2 className="w-3.5 h-3.5" />
              )}
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserItemCard;
