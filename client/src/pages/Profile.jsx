import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import appContext from '../context/UserAuth';
import axios from '../utils/axiosInstance';
import {
  User,
  MapPin,
  CheckCircle2,
  Edit,
  Package,
  Loader2,
  ShieldCheck,
  Activity,
  X,
  Save,
  Image as ImageIcon,
  Upload,
  Trash2,
  PlusCircle,
  Clock,
} from 'lucide-react';
import toast from 'react-hot-toast';
import UserItemCard from '../ui/UserItemCard';
import TabButton from '../ui/TabButton';

const Profile = () => {
  const { user, setuser } = useContext(appContext);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({ username: '' });
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarBase64, setAvatarBase64] = useState(null);
  const [editLoading, setEditLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    fetchUserItems();
  }, [user]);

  const fetchUserItems = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/user/items`,
        { withCredentials: true }
      );
      if (res.status === 200) {
        setItems(res.data.items);
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch items');
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = () => {
    setEditForm({ username: user.username || '' });
    setAvatarPreview(null);
    setAvatarBase64(null);
    setShowEditModal(true);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be less than 5MB');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setAvatarPreview(reader.result);
      setAvatarBase64(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setEditLoading(true);
    try {
      const payload = { username: editForm.username };
      if (avatarBase64) {
        payload.avatarBase64 = avatarBase64;
      }
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/user/profile/update`,
        payload,
        { withCredentials: true }
      );
      if (res.status === 200) {
        setuser(res.data.user);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        toast.success('Profile updated successfully!');
        setShowEditModal(false);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setEditLoading(false);
    }
  };

  const handleToggleRecovered = async (itemId, currentStatus) => {
    try {
      const updatedItems = items.map((item) =>
        item._id === itemId ? { ...item, isRecovered: !currentStatus } : item
      );
      setItems(updatedItems);

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/user/update/recovery/status`,
        { itemId, isRecovered: !currentStatus },
        { withCredentials: true }
      );

      if (res.status === 200) {
        toast.success(res.data.message);
        setItems(
          items.map((item) => (item._id === itemId ? res.data.item : item))
        );
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to update status');
      fetchUserItems();
    }
  };

  const handleDeleteItem = async (itemId) => {
    if (
      !window.confirm(
        'Are you sure you want to delete this item? This action cannot be undone.'
      )
    )
      return;
    setDeletingId(itemId);
    try {
      const res = await axios.delete(
        `${import.meta.env.VITE_API_URL}/item/delete/${itemId}`,
        { withCredentials: true }
      );
      if (res.status === 200) {
        setItems(items.filter((item) => item._id !== itemId));
        toast.success('Item deleted successfully');
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to delete item');
    } finally {
      setDeletingId(null);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-100">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  const recoveredCount = items.filter((i) => i.isRecovered).length;

  const filteredItems =
    activeTab === 'all'
      ? items
      : activeTab === 'active'
        ? items.filter((i) => !i.isRecovered)
        : items.filter((i) => i.isRecovered);

  return (
    <div className="min-h-screen bg-base-100 selection:bg-primary/30 pt-16">
      <div className="fixed inset-0 overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/8 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-5%] left-[-5%] w-[40%] h-[40%] bg-secondary/8 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-24">
        <div className="relative bg-base-100 border border-base-content/5 rounded-3xl shadow-xl overflow-hidden mb-8">
          <div className="h-40 sm:h-52 relative overflow-hidden bg-base-300">
            <div className="absolute -top-12 -left-12 w-64 h-64 rounded-full bg-primary/60 blur-3xl animate-[pulse_6s_ease-in-out_infinite]" />
            <div className="absolute top-4 right-0 w-72 h-72 rounded-full bg-secondary/50 blur-3xl animate-[pulse_8s_ease-in-out_infinite_1s]" />
            <div className="absolute -bottom-16 left-1/3 w-80 h-56 rounded-full bg-accent/40 blur-3xl animate-[pulse_7s_ease-in-out_infinite_2s]" />
            <div className="absolute -bottom-8 right-1/4 w-48 h-48 rounded-full bg-primary/30 blur-2xl animate-[pulse_5s_ease-in-out_infinite_0.5s]" />
            <div
              className="absolute inset-0 opacity-[0.12] mix-blend-overlay"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
              }}
            />

            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />

            <div className="absolute top-6 right-12 w-20 h-20 rounded-full border-2 border-white/10 animate-[spin_20s_linear_infinite]" />
            <div className="absolute bottom-4 left-16 w-12 h-12 rounded-full border border-white/10 animate-[spin_15s_linear_infinite_reverse]" />

            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-base-100 to-transparent" />
          </div>

          <div className="relative px-6 sm:px-10 pb-8">
            <div className="-mt-20 sm:-mt-24 mb-5 flex items-end justify-between">
              <div className="relative group/avatar">
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl border-4 border-base-100 shadow-2xl overflow-hidden bg-base-200 ring-4 ring-base-100">
                  <img
                    src={
                      user.avatarUrl &&
                      user.avatarUrl.startsWith('http') &&
                      !user.avatarUrl.includes('google.com/url')
                        ? user.avatarUrl
                        : `https://ui-avatars.com/api/?name=${encodeURIComponent(user.username)}&background=6366f1&color=fff&bold=true&size=200`
                    }
                    alt={user.username}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover/avatar:scale-110"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      if (!e.target.dataset.fallback) {
                        e.target.dataset.fallback = 'true';
                        e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.username)}&background=6366f1&color=fff&bold=true&size=200`;
                      }
                    }}
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success rounded-full border-[3px] border-base-100 shadow-sm" />
              </div>

              {user.authProvider !== 'google' && (
                <button
                  onClick={openEditModal}
                  className="px-5 py-2.5 rounded-xl bg-base-200 hover:bg-base-300 text-base-content text-sm font-bold flex items-center gap-2 transition-colors border border-base-content/5 cursor-pointer active:scale-95"
                >
                  <Edit className="w-4 h-4" />
                  Edit Profile
                </button>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <h1 className="text-3xl sm:text-4xl font-black text-base-content tracking-tight">
                  {user.username}
                </h1>
                <p className="text-base-content/50 text-sm font-medium mt-1">
                  {user.email}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-bold">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-base-200 text-base-content/60 rounded-lg text-xs font-bold">
                  <User className="w-3.5 h-3.5" />
                  {user.authProvider === 'google' ? 'Google' : 'Email'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            {
              label: 'Total Reports',
              value: items.length,
              icon: Package,
              color: 'text-primary',
              bg: 'bg-primary/10',
            },
            {
              label: 'Recovered',
              value: recoveredCount,
              icon: CheckCircle2,
              color: 'text-success',
              bg: 'bg-success/10',
            },
            {
              label: 'Success Rate',
              value:
                items.length > 0
                  ? `${Math.round((recoveredCount / items.length) * 100)}%`
                  : '—',
              icon: Activity,
              color: 'text-secondary',
              bg: 'bg-secondary/10',
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-base-100 border border-base-content/5 rounded-2xl p-5 sm:p-6 flex flex-col gap-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <div
                className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center`}
              >
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-base-content tracking-tight">
                  {stat.value}
                </p>
                <p className="text-xs font-medium text-base-content/40 mt-0.5">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-black text-base-content tracking-tight">
              Your Items
            </h2>

            <div className="flex items-center bg-base-200 rounded-xl p-1 text-sm font-bold">
              {[
                { key: 'all', label: 'All' },
                { key: 'active', label: 'Active' },
                { key: 'recovered', label: 'Recovered' },
              ].map((tab) => (
                <TabButton
                  key={tab.key}
                  active={activeTab === tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  tab={tab}
                  items={items}
                />
              ))}
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-24">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : items.length === 0 ? (
            <div className="bg-base-100 border border-base-content/5 rounded-3xl py-20 px-6 text-center shadow-sm">
              <div className="w-16 h-16 bg-base-200 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <Package className="w-8 h-8 text-base-content/20" />
              </div>
              <h3 className="text-lg font-bold text-base-content mb-2">
                No items yet
              </h3>
              <p className="text-base-content/40 text-sm max-w-sm mx-auto mb-8">
                Report a lost or found item to get started. Your community is
                here to help!
              </p>
              <Link to="/add-item">
                <button className="px-6 py-3 bg-primary text-primary-content rounded-xl font-bold hover:brightness-110 active:scale-95 transition-all flex items-center gap-2 mx-auto cursor-pointer shadow-lg shadow-primary/20">
                  <PlusCircle className="w-5 h-5" />
                  Report an Item
                </button>
              </Link>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="bg-base-100 border border-base-content/5 rounded-3xl py-16 px-6 text-center shadow-sm">
              <p className="text-base-content/40 text-sm font-medium">
                No {activeTab} items found.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredItems.map((item) => (
                <UserItemCard
                  key={item._id}
                  item={item}
                  handleToggleRecovered={handleToggleRecovered}
                  handleDeleteItem={handleDeleteItem}
                  deletingId={deletingId}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowEditModal(false)}
          />

          <div className="relative w-full max-w-md bg-base-100 rounded-3xl border border-base-content/10 shadow-2xl p-8 animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowEditModal(false)}
              className="absolute top-5 right-5 w-9 h-9 rounded-xl bg-base-200 hover:bg-base-300 flex items-center justify-center text-base-content/40 hover:text-base-content transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h2 className="text-xl font-black text-base-content tracking-tight mb-6">
              Edit Profile
            </h2>

            <form onSubmit={handleProfileUpdate} className="space-y-5">
              {/* Username */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-base-content/40 ml-0.5 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  Username
                </label>
                <input
                  type="text"
                  value={editForm.username}
                  onChange={(e) =>
                    setEditForm({ ...editForm, username: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-base-200 border border-base-content/5 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all font-medium text-base-content placeholder:text-base-content/30"
                  placeholder="Enter new username"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-base-content/40 ml-0.5 flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5" />
                  Avatar Image
                </label>
                <div
                  className="relative w-full border-2 border-dashed border-base-content/10 rounded-xl hover:border-primary/40 transition-all cursor-pointer group/upload"
                  onClick={() =>
                    document.getElementById('avatar-upload').click()
                  }
                >
                  <input
                    id="avatar-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="hidden"
                  />
                  {avatarPreview ? (
                    <div className="p-3 flex items-center gap-3">
                      <img
                        src={avatarPreview}
                        alt="Preview"
                        className="w-16 h-16 rounded-xl object-cover border border-base-content/10 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-base-content truncate">
                          Image selected
                        </p>
                        <p className="text-xs text-base-content/40 mt-0.5">
                          Click to change
                        </p>
                      </div>
                      <CheckCircle2 className="w-5 h-5 text-success shrink-0" />
                    </div>
                  ) : (
                    <div className="py-6 px-4 flex flex-col items-center gap-2">
                      <div className="w-12 h-12 bg-base-200 group-hover/upload:bg-primary/10 rounded-xl flex items-center justify-center transition-colors">
                        <Upload className="w-5 h-5 text-base-content/30 group-hover/upload:text-primary transition-colors" />
                      </div>
                      <p className="text-sm font-medium text-base-content/50">
                        Click to upload
                      </p>
                      <p className="text-[10px] text-base-content/30">
                        JPG, PNG, GIF • Max 5MB
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 py-3 rounded-xl font-bold text-sm bg-base-200 text-base-content/60 hover:bg-base-300 transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={editLoading}
                  className="flex-1 py-3 rounded-xl font-bold text-sm bg-primary text-primary-content shadow-lg shadow-primary/20 hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {editLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
