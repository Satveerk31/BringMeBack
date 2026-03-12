import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from '../utils/axiosInstance';
import {
  MapPin,
  Calendar,
  CheckCircle2,
  Package,
  Loader2,
  User,
  Clock,
  Tag,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Shield,
  Mail,
} from 'lucide-react';
import toast from 'react-hot-toast';

const Item = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/item/${id}`,
          { withCredentials: true }
        );
        if (res.status === 200) {
          setItem(res.data.item);
        }
      } catch (err) {
        console.error(err);
        toast.error('Failed to load item details');
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-100">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
          <p className="text-xs font-bold text-base-content/30 uppercase tracking-widest">
            Loading details
          </p>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-100 px-6">
        <div className="text-center">
          <div className="w-20 h-20 bg-base-200 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Package className="w-10 h-10 text-base-content/20" />
          </div>
          <h2 className="text-2xl font-black text-base-content mb-2">
            Item Not Found
          </h2>
          <p className="text-base-content/40 text-sm mb-8">
            This item may have been removed or doesn't exist.
          </p>
          <Link
            to="/browse"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-content rounded-xl font-bold hover:brightness-110 active:scale-95 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Browse
          </Link>
        </div>
      </div>
    );
  }

  const reporter = item.reportedBy;
  const images = item.images || [];
  const location =
    typeof item.location === 'object' && item.location?.coordinates
      ? `${item.location.coordinates[1].toFixed(4)}°N, ${item.location.coordinates[0].toFixed(4)}°E`
      : item.location || 'Location not available';

  const categoryLabels = {
    wallet: 'Wallet',
    phone: 'Phone',
    documents: 'Documents',
    keys: 'Keys',
    pet: 'Pet',
    bag: 'Bag',
    other: 'Other',
  };

  return (
    <div className="min-h-screen pt-20 bg-base-100 selection:bg-primary/30">
      <div className="fixed inset-0 overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[40%] h-[40%] bg-secondary/8 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-28 pb-24">
        <Link
          to="/browse"
          className="inline-flex items-center gap-2 text-sm font-bold text-base-content/40 hover:text-primary transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Browse
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-3 space-y-4">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-base-200 border border-base-content/5 shadow-sm">
              {images.length > 0 ? (
                <img
                  src={images[activeImage]}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-base-content/10">
                  <Package className="w-16 h-16" />
                </div>
              )}

              <div
                className={`absolute top-4 left-4 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide backdrop-blur-md ${
                  item.status === 'lost'
                    ? 'bg-error/90 text-error-content'
                    : 'bg-success/90 text-success-content'
                }`}
              >
                {item.status}
              </div>

              <div
                className={`absolute top-4 right-4 px-3 py-1.5 rounded-lg text-xs font-bold backdrop-blur-md flex items-center gap-1.5 ${
                  item.isRecovered
                    ? 'bg-success/90 text-success-content'
                    : 'bg-warning/90 text-warning-content'
                }`}
              >
                {item.isRecovered ? (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Recovered
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Not Recovered
                  </>
                )}
              </div>

              {images.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setActiveImage((prev) =>
                        prev === 0 ? images.length - 1 : prev - 1
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/60 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() =>
                      setActiveImage((prev) =>
                        prev === images.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/40 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/60 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                      activeImage === i
                        ? 'border-primary shadow-md scale-105'
                        : 'border-base-content/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${item.title} ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-primary/10 text-primary rounded-md text-[11px] font-bold uppercase tracking-wide mb-3">
                <Tag className="w-3 h-3" />
                {categoryLabels[item.category] || item.category}
              </span>
              <h1 className="text-3xl font-black text-base-content tracking-tight leading-tight">
                {item.title}
              </h1>
            </div>

            <div>
              <h3 className="text-xs font-bold text-base-content/40 uppercase tracking-wide mb-2">
                Description
              </h3>
              <p className="text-base-content/70 text-sm leading-relaxed">
                {item.description || 'No description provided.'}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-base-200/60 rounded-xl p-4 space-y-1">
                <div className="flex items-center gap-1.5 text-base-content/30">
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-bold uppercase tracking-wide">
                    {item.status === 'lost' ? 'Lost Date' : 'Found Date'}
                  </span>
                </div>
                <p className="text-sm font-bold text-base-content">
                  {new Date(
                    item.status === 'lost'
                      ? item.lostDate
                      : item.foundDate || item.createdAt
                  ).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
              </div>

              <div className="bg-base-200/60 rounded-xl p-4 space-y-1">
                <div className="flex items-center gap-1.5 text-base-content/30">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-bold uppercase tracking-wide">
                    Reported
                  </span>
                </div>
                <p className="text-sm font-bold text-base-content">
                  {new Date(item.createdAt).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
              </div>

              <div className="bg-base-200/60 rounded-xl p-4 space-y-1 col-span-2">
                <div className="flex items-center gap-1.5 text-base-content/30">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="text-[10px] font-bold uppercase tracking-wide">
                    Location
                  </span>
                </div>
                <p className="text-sm font-bold text-base-content">
                  {location}
                </p>
              </div>
            </div>

            <div
              className={`rounded-xl p-5 flex items-center gap-4 border ${
                item.isRecovered
                  ? 'bg-success/5 border-success/20'
                  : 'bg-warning/5 border-warning/20'
              }`}
            >
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  item.isRecovered ? 'bg-success/15' : 'bg-warning/15'
                }`}
              >
                {item.isRecovered ? (
                  <CheckCircle2 className="w-5 h-5 text-success" />
                ) : (
                  <Shield className="w-5 h-5 text-warning" />
                )}
              </div>
              <div>
                <p
                  className={`text-sm font-bold ${item.isRecovered ? 'text-success' : 'text-warning'}`}
                >
                  {item.isRecovered
                    ? 'This item has been recovered!'
                    : 'This item has not been recovered yet'}
                </p>
                <p className="text-xs text-base-content/40 mt-0.5">
                  {item.isRecovered
                    ? 'The owner has marked this report as resolved.'
                    : 'If you have information, please contact the reporter.'}
                </p>
              </div>
            </div>

            {reporter && (
              <div className="bg-base-100 border border-base-content/5 rounded-xl p-5 shadow-sm">
                <h3 className="text-xs font-bold text-base-content/40 uppercase tracking-wide mb-4">
                  Reported By
                </h3>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl overflow-hidden bg-base-200 shrink-0">
                    <img
                      src={
                        reporter.avatarUrl &&
                        reporter.avatarUrl.startsWith('http') &&
                        !reporter.avatarUrl.includes('google.com/url')
                          ? reporter.avatarUrl
                          : `https://ui-avatars.com/api/?name=${encodeURIComponent(reporter.username || 'U')}&background=6366f1&color=fff&bold=true&size=100`
                      }
                      alt={reporter.username}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        if (!e.target.dataset.fallback) {
                          e.target.dataset.fallback = 'true';
                          e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(reporter.username || 'U')}&background=6366f1&color=fff&bold=true&size=100`;
                        }
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-base-content truncate">
                      {reporter.username}
                    </p>
                    <p className="text-xs text-base-content/40 truncate flex items-center gap-1">
                      <Mail className="w-3 h-3" />
                      {reporter.email}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Item;
