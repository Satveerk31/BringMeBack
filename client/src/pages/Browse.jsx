import React, { useState, useEffect, useCallback } from 'react';
import axios from '../utils/axiosInstance';
import {
  Search,
  MapPin,
  Wallet,
  Smartphone,
  FileText,
  Key,
  Cat,
  Briefcase,
  Box,
  Navigation,
  ChevronLeft,
  ChevronRight,
  Loader2,
  X,
  Layers,
  Compass,
  Map as MapIcon,
  Tag,
} from 'lucide-react';
import ItemCard from '../ui/ItemCard';
import CategoryButton from '../ui/CategoryButton';

const Browse = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage] = useState(9);

  const [userLocation, setUserLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [nearbyMode, setNearbyMode] = useState(false);
  const [radius, setRadius] = useState(5000);

  const [filters, setFilters] = useState({
    status: 'all',
    category: 'all',
    recovery: 'not-recovered',
    searchQuery: '',
  });

  const categoryOptions = [
    { id: 'all', label: 'All Items', icon: <Layers size={16} /> },
    { id: 'wallet', label: 'Wallets', icon: <Wallet size={16} /> },
    { id: 'phone', label: 'Phones', icon: <Smartphone size={16} /> },
    { id: 'documents', label: 'Documents', icon: <FileText size={16} /> },
    { id: 'keys', label: 'Keys', icon: <Key size={16} /> },
    { id: 'pet', label: 'Pets', icon: <Cat size={16} /> },
    { id: 'bag', label: 'Bags', icon: <Briefcase size={16} /> },
    { id: 'other', label: 'Others', icon: <Box size={16} /> },
  ];

  const statuses = [
    { id: 'all', label: 'All' },
    { id: 'lost', label: 'Lost' },
    { id: 'found', label: 'Found' },
  ];

  const getUserLocation = () => {
    setLocationLoading(true);
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      setLocationLoading(false);
      return;
    }

    const geoOptions = {
      enableHighAccuracy: false,
      timeout: 15000,
      maximumAge: 300000,
    };

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setNearbyMode(true);
        setLocationLoading(false);
      },
      () => {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            setUserLocation({
              latitude: pos.coords.latitude,
              longitude: pos.coords.longitude,
            });
            setNearbyMode(true);
            setLocationLoading(false);
          },
          () => {
            alert('Unable to get your location. Please check your settings.');
            setLocationLoading(false);
          },
          { enableHighAccuracy: true, timeout: 30000 }
        );
      },
      geoOptions
    );
  };

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      let url = `${import.meta.env.VITE_API_URL}/item/all`;
      let params = { page: currentPage, limit: itemsPerPage };

      if (nearbyMode && userLocation) {
        url = `${import.meta.env.VITE_API_URL}/item/nearby`;
        params = {
          lat: userLocation.latitude,
          lng: userLocation.longitude,
          radius,
        };
      }

      const response = await axios.get(url, { params, withCredentials: true });
      if (response.data?.items) {
        setItems(response.data.items);
        if (!nearbyMode) {
          const countRes = await axios.get(
            `${import.meta.env.VITE_API_URL}/item/count/items`,
            { withCredentials: true }
          );
          setTotalItems(countRes.data.itemCount || response.data.items.length);
        } else {
          setTotalItems(response.data.items.length);
        }
      }
    } catch (error) {
      console.error('Fetch error:', error);
    } finally {
      setLoading(false);
    }
  }, [currentPage, itemsPerPage, nearbyMode, userLocation, radius]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const filteredItems = items.filter((item) => {
    const matchesStatus =
      filters.status === 'all' || item.status === filters.status;
    const matchesCategory =
      filters.category === 'all' || item.category === filters.category;
    const matchesRecovery =
      filters.recovery === 'all' ||
      (filters.recovery === 'recovered' && item.isRecovered) ||
      (filters.recovery === 'not-recovered' && !item.isRecovered);
    const matchesSearch =
      !filters.searchQuery ||
      item.title.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
      item.description
        ?.toLowerCase()
        .includes(filters.searchQuery.toLowerCase());
    return matchesStatus && matchesCategory && matchesRecovery && matchesSearch;
  });

  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return (
    <div className="min-h-screen  selection:bg-primary/20 pt-44 pb-20 px-6 md:px-10 transition-colors duration-300">
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-5%] right-[-5%] w-[45%] h-[45%] bg-primary/20 rounded-full blur-[140px] opacity-40"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px] opacity-40"></div>
      </div>

      <div className="max-w-[1500px] mx-auto">
        <div className="flex flex-col lg:flex-row gap-12">
          <aside className="lg:w-80 shrink-0">
            <div className="sticky top-32 space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest mb-2">
                  <Navigation size={12} /> Live Database
                </div>
                <h1 className="text-4xl font-black text-base-content tracking-tighter">
                  Browse <span className="text-primary italic">Feed</span>
                </h1>
                <p className="text-sm font-medium text-base-content/60">
                  {nearbyMode
                    ? 'Scanning your local community'
                    : 'Discover reports across India'}
                </p>
              </div>

              <div className="bg-base-100 p-7 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-base-200">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-base-content/40 mb-5 flex items-center gap-2">
                  <Compass size={14} className="text-primary" /> Distance Scan
                </h3>
                <button
                  onClick={() =>
                    nearbyMode
                      ? (setNearbyMode(false), setUserLocation(null))
                      : getUserLocation()
                  }
                  disabled={locationLoading}
                  className={`w-full py-4 rounded-2xl cursor-pointer font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-3 shadow-xl active:scale-95
                    ${
                      nearbyMode
                        ? 'bg-emerald-500 text-white'
                        : 'bg-neutral text-neutral-content shadow-base-200 hover:bg-neutral/90'
                    }`}
                >
                  {locationLoading ? (
                    <Loader2 size={18} className="animate-spin text-white " />
                  ) : nearbyMode ? (
                    <>
                      <MapPin size={18} /> Nearby Active
                    </>
                  ) : (
                    <>
                      <Compass size={18} /> Locate Nearby
                    </>
                  )}
                </button>

                {nearbyMode && userLocation && (
                  <div className="mt-8 pt-6 border-t border-base-200 space-y-5 animate-in fade-in zoom-in-95">
                    <div className="flex justify-between items-center text-[10px] font-black text-base-content/40 uppercase tracking-widest">
                      <span>Search Area</span>
                      <span className="text-primary bg-primary/5 px-2 py-0.5 rounded-md">
                        {(radius / 1000).toFixed(1)} KM
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1000"
                      max="50000"
                      step="1000"
                      value={radius}
                      onChange={(e) => setRadius(Number(e.target.value))}
                      className="w-full h-1.5 bg-base-200 rounded-full appearance-none cursor-pointer accent-primary"
                    />
                    <div className="flex items-center gap-2 text-[9px] font-bold text-base-content/30 uppercase tracking-tight">
                      <MapIcon size={12} />
                      Target: {userLocation.latitude.toFixed(2)}°N,{' '}
                      {userLocation.longitude.toFixed(2)}°E
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-base-100 p-7 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-base-200">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-base-content/40 mb-5 flex items-center gap-2">
                  <Tag size={14} className="text-primary" /> Filter Categories
                </h3>
                <div className="grid grid-cols-1 gap-1.5">
                  {categoryOptions.map((cat) => (
                    <CategoryButton
                      key={cat.id}
                      cat={cat}
                      filters={filters}
                      setFilters={setFilters}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-base-content/40 flex items-center gap-2">
                  Status
                </h3>
                <div className="bg-base-200 p-1.5 rounded-2xl flex items-center">
                  {statuses.map((s) => (
                    <button
                      key={s.id}
                      onClick={() =>
                        setFilters((f) => ({ ...f, status: s.id }))
                      }
                      className={`flex-1 cursor-pointer py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all
                        ${filters.status === s.id ? 'bg-base-100 text-primary shadow-sm' : 'text-base-content/40 hover:text-base-content/60'}`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-base-content/40 flex items-center gap-2">
                  Recovery
                </h3>
                <div className="bg-base-200 p-1.5 rounded-2xl flex items-center">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'recovered', label: 'Recovered' },
                    { id: 'not-recovered', label: 'Active' },
                  ].map((r) => (
                    <button
                      key={r.id}
                      onClick={() =>
                        setFilters((f) => ({ ...f, recovery: r.id }))
                      }
                      className={`flex-1 py-3 cursor-pointer rounded-xl text-[10px] font-black uppercase tracking-widest transition-all
                        ${filters.recovery === r.id ? 'bg-base-100 text-primary shadow-sm' : 'text-base-content/40 hover:text-base-content/60'}`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              {(filters.category !== 'all' ||
                filters.status !== 'all' ||
                filters.recovery !== 'all' ||
                nearbyMode ||
                filters.searchQuery) && (
                <button
                  onClick={() => {
                    setFilters({
                      status: 'all',
                      category: 'all',
                      recovery: 'all',
                      searchQuery: '',
                    });
                    setNearbyMode(false);
                    setUserLocation(null);
                  }}
                  className="w-full cursor-pointer py-4 text-[10px] font-black uppercase tracking-[0.2em] text-base-content/30 hover:text-error transition-colors flex items-center justify-center gap-2 border border-dashed border-base-300 rounded-2xl"
                >
                  <X size={14} /> Clear Preferences
                </button>
              )}
            </div>
          </aside>

          <main className="flex-1 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="relative group">
              <div className="absolute left-7 top-1/2 -translate-y-1/2 text-base-content/30 group-focus-within:text-primary transition-colors">
                <Search size={22} />
              </div>
              <input
                type="text"
                placeholder="Search lost wallets, keys, or pets near you..."
                value={filters.searchQuery}
                onChange={(e) =>
                  setFilters((f) => ({ ...f, searchQuery: e.target.value }))
                }
                className="w-full bg-base-100 border-2 border-transparent rounded-[2rem] py-6 pl-16 pr-8 text-base font-bold placeholder:text-base-content/30 focus:outline-none focus:border-primary/20 focus:ring-4 focus:ring-primary/5 transition-all shadow-[0_20px_50px_rgba(0,0,0,0.04)] text-base-content"
              />
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-48 gap-6">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-primary/10 border-t-primary rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-6 h-6 bg-primary/20 rounded-full animate-pulse"></div>
                  </div>
                </div>
                <p className="text-[11px] font-black uppercase tracking-[0.4em] text-base-content/30 italic">
                  Syncing Reports
                </p>
              </div>
            ) : filteredItems.length === 0 ? (
              <div className="py-40 text-center bg-base-100 rounded-[3.5rem] border border-dashed border-base-200 shadow-sm">
                <div className="w-24 h-24 bg-base-200 rounded-[2rem] flex items-center justify-center mx-auto mb-8 text-base-content/20 border border-base-200">
                  <Search size={44} strokeWidth={1.5} />
                </div>
                <h3 className="text-3xl font-black text-base-content tracking-tight">
                  Empty Discovery
                </h3>
                <p className="text-base-content/40 font-medium max-w-sm mx-auto mt-3 px-6">
                  We couldn't find any items matching your specific criteria.
                  Try expanding your search radius.
                </p>
              </div>
            ) : (
              <div className="space-y-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                  {filteredItems.map((item, idx) => (
                    <ItemCard key={item._id} item={item} idx={idx} />
                  ))}
                </div>

                {totalPages > 1 && !nearbyMode && (
                  <div className="mt-20 flex justify-center items-center gap-3">
                    <button
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                      className="w-14 h-14 rounded-2xl bg-base-100 border border-base-200 flex items-center justify-center text-base-content/40 hover:text-primary hover:border-primary/20 disabled:opacity-30 transition-all shadow-sm"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <div className="px-8 py-4 bg-base-100 border border-base-200 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] text-base-content/40 shadow-sm">
                      <span className="text-primary">{currentPage}</span> /{' '}
                      {totalPages}
                    </div>
                    <button
                      onClick={() =>
                        setCurrentPage((p) => Math.min(totalPages, p + 1))
                      }
                      disabled={currentPage === totalPages}
                      className="w-14 h-14 rounded-2xl bg-base-100 border border-base-200 flex items-center justify-center text-base-content/40 hover:text-primary hover:border-primary/20 disabled:opacity-30 transition-all shadow-sm"
                    >
                      <ChevronRight size={22} />
                    </button>
                  </div>
                )}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Browse;
