import React, { useState } from 'react';
import axios from '../utils/axiosInstance';
import {
  MapPin,
  Upload,
  X,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Navigation,
  Search,
  ChevronRight,
  ImageIcon,
  ShieldCheck,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AddItem = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);
  const [uploadingImages, setUploadingImages] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'wallet',
    status: 'lost',
    images: [],
    latitude: null,
    longitude: null,
  });

  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const categories = [
    'wallet',
    'phone',
    'documents',
    'keys',
    'pet',
    'bag',
    'other',
  ];

  const getUserLocation = () => {
    setLocationLoading(true);
    setError('');

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      setLocationLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setFormData((prev) => ({
          ...prev,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }));
        setLocationLoading(false);
        setSuccess('Location captured successfully!');
        setTimeout(() => setSuccess(''), 3000);
      },
      (error) => {
        console.error('Error getting location:', error);

        navigator.geolocation.getCurrentPosition(
          (position) => {
            setFormData((prev) => ({
              ...prev,
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            }));
            setLocationLoading(false);
            setSuccess('Location captured successfully!');
            setTimeout(() => setSuccess(''), 3000);
          },
          () => {
            setError(
              'Unable to get your location. Please enter coordinates manually or enable location services.'
            );
            setLocationLoading(false);
          },
          {
            enableHighAccuracy: true,
            timeout: 30000,
            maximumAge: 60000,
          }
        );
      },
      {
        enableHighAccuracy: false,
        timeout: 15000,
        maximumAge: 300000,
      }
    );
  };

  const handleImageSelect = (e) => {
    const files = Array.from(e.target.files);

    if (files.length + imageFiles.length > 5) {
      setError('Maximum 5 images allowed');
      return;
    }

    setImageFiles((prev) => [...prev, ...files]);

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviews((prev) => [...prev, reader.result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const compressAndConvertImage = (
    file,
    maxWidth = 1200,
    maxHeight = 1200,
    quality = 0.8
  ) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);

      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;

        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > maxWidth) {
              height = (height * maxWidth) / width;
              width = maxWidth;
            }
          } else {
            if (height > maxHeight) {
              width = (width * maxHeight) / height;
              height = maxHeight;
            }
          }

          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          const compressedBase64 = canvas.toDataURL('image/jpeg', quality);
          resolve(compressedBase64);
        };

        img.onerror = reject;
      };

      reader.onerror = reject;
    });
  };

  const convertImagesToBase64 = async () => {
    if (imageFiles.length === 0) return [];

    setUploadingImages(true);
    const base64Images = [];

    try {
      for (const file of imageFiles) {
        const compressedBase64 = await compressAndConvertImage(file);
        base64Images.push(compressedBase64);
      }
    } catch (error) {
      console.error('Error converting images:', error);
      throw new Error('Failed to process images');
    } finally {
      setUploadingImages(false);
    }

    return base64Images;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.title.trim()) {
      setError('Please enter a title');
      return;
    }

    if (!formData.category) {
      setError('Please select a category');
      return;
    }

    if (formData.latitude === null || formData.longitude === null) {
      setError('Please capture your location or enter coordinates manually');
      return;
    }

    if (imageFiles.length === 0) {
      setError('Please upload at least one image');
      return;
    }

    setLoading(true);

    try {
      const base64Images = await convertImagesToBase64();
      await axios.post(
        `${import.meta.env.VITE_API_URL}/item/create`,
        {
          title: formData.title,
          description: formData.description,
          category: formData.category,
          status: formData.status,
          images: base64Images,
          latitude: formData.latitude,
          longitude: formData.longitude,
        },
        {
          withCredentials: true,
        }
      );

      setSuccess('Item reported successfully!');
      setTimeout(() => {
        navigate('/browse');
      }, 2000);
    } catch (err) {
      console.error('Error creating item:', err);
      setError(
        err.response?.data?.message ||
          'Failed to report item. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-base-200 pt-42 pb-16 transition-colors duration-300">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold text-base-content mb-2">
            Report an Item
          </h1>
          <p className="text-base-content/60">
            Help reunite lost items with their owners
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-error/10 border-l-4 border-error rounded-lg flex items-start gap-3 max-w-4xl mx-auto">
            <AlertCircle className="w-5 h-5 text-error mt-0.5" />
            <div>
              <p className="text-error font-medium">Error</p>
              <p className="text-error/80 text-sm">{error}</p>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-success/10 border-l-4 border-success rounded-lg flex items-start gap-3 max-w-4xl mx-auto">
            <CheckCircle2 className="w-5 h-5 text-success mt-0.5" />
            <div>
              <p className="text-success font-medium">Success</p>
              <p className="text-success/80 text-sm">{success}</p>
            </div>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="bg-base-100 rounded-2xl shadow-xl p-8 lg:p-12 border border-base-300"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-base-content mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold">
                    1
                  </span>
                  Item Details
                </h3>
                <div className="mb-8">
                  <label className="block text-sm font-medium text-base-content/80 mb-4">
                    Item Status <span className="text-error">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className="cursor-pointer group">
                      <input
                        type="radio"
                        name="status"
                        value="lost"
                        checked={formData.status === 'lost'}
                        onChange={handleInputChange}
                        className="sr-only peer"
                      />
                      <div className="p-6 border-2 border-base-200 rounded-xl peer-checked:border-error peer-checked:bg-error/5 transition-all hover:border-error/30 text-center h-full flex flex-col items-center justify-center gap-2 group-hover:shadow-md">
                        <div
                          className={`p-3 rounded-full ${formData.status === 'lost' ? 'bg-error/20 text-error' : 'bg-base-200 text-base-content/50'}`}
                        >
                          <Search className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-bold text-base-content peer-checked:text-error">
                            Lost Something?
                          </p>
                          <p className="text-xs text-base-content/50 mt-1">
                            I am looking for an item
                          </p>
                        </div>
                      </div>
                    </label>
                    <label className="cursor-pointer group">
                      <input
                        type="radio"
                        name="status"
                        value="found"
                        checked={formData.status === 'found'}
                        onChange={handleInputChange}
                        className="sr-only peer"
                      />
                      <div className="p-6 border-2 border-base-200 rounded-xl peer-checked:border-success peer-checked:bg-success/5 transition-all hover:border-success/30 text-center h-full flex flex-col items-center justify-center gap-2 group-hover:shadow-md">
                        <div
                          className={`p-3 rounded-full ${formData.status === 'found' ? 'bg-success/20 text-success' : 'bg-base-200 text-base-content/50'}`}
                        >
                          <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-bold text-base-content peer-checked:text-success">
                            Found Something?
                          </p>
                          <p className="text-xs text-base-content/50 mt-1">
                            I found an item
                          </p>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-base-content/80 mb-2">
                    Title <span className="text-error">*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g., Black leather wallet"
                    className="w-full px-4 py-3 border border-base-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition bg-base-200/50 focus:bg-base-100 text-base-content placeholder:text-base-content/30"
                    required
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-base-content/80 mb-2">
                    Category <span className="text-error">*</span>
                  </label>
                  <div className="relative">
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-base-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition capitalize bg-base-200/50 focus:bg-base-100 text-base-content appearance-none cursor-pointer"
                      required
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat} className="capitalize">
                          {cat}
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none text-base-content/50">
                      <ChevronRight className="w-5 h-5 rotate-90" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-base-content/80 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Provide additional details about the item (color, brand, unique marks, etc.)..."
                    rows="6"
                    className="w-full px-4 py-3 border border-base-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition resize-none bg-base-200/50 focus:bg-base-100 text-base-content placeholder:text-base-content/30"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-base-content mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold">
                    2
                  </span>
                  Evidence & Location
                </h3>

                <div className="mb-8 p-6 bg-base-200/50 rounded-xl border-2 border-dashed border-base-300 hover:border-primary/50 transition-colors">
                  <label className="block text-sm font-medium text-base-content/80 mb-4">
                    Photos <span className="text-error">*</span> (Max 5)
                  </label>

                  {imagePreviews.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
                      {imagePreviews.map((preview, index) => (
                        <div
                          key={index}
                          className="relative group aspect-square"
                        >
                          <img
                            src={preview}
                            alt={`Preview ${index + 1}`}
                            className="w-full h-full object-cover rounded-lg shadow-sm border border-base-300"
                          />
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute top-2 right-2 bg-base-100/90 text-error rounded-full p-1.5 shadow-md opacity-0 group-hover:opacity-100 transition-all hover:bg-error/10"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                      {imagePreviews.length < 5 && (
                        <label className="flex flex-col items-center justify-center aspect-square border-2 border-dashed border-base-300 rounded-lg cursor-pointer hover:bg-base-100 hover:border-primary/50 transition-all group">
                          <Upload className="w-8 h-8 text-base-content/40 group-hover:text-primary transition-colors" />
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleImageSelect}
                            className="hidden"
                          />
                        </label>
                      )}
                    </div>
                  )}

                  {imagePreviews.length === 0 && (
                    <label className="flex flex-col items-center justify-center w-full h-48 cursor-pointer hover:bg-base-100 rounded-lg transition-colors group">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <div className="p-4 bg-base-100 rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform">
                          <ImageIcon className="w-8 h-8 text-primary" />
                        </div>
                        <p className="text-sm text-base-content/60 font-medium">
                          Click to upload photos
                        </p>
                        <p className="text-xs text-base-content/40 mt-1">
                          or drag and drop here
                        </p>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageSelect}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                <div className="mb-8">
                  <label className="block text-sm font-medium text-base-content/80 mb-4">
                    Location <span className="text-error">*</span>
                  </label>

                  <div className="bg-primary/5 rounded-xl p-6 border border-primary/10">
                    <button
                      type="button"
                      onClick={getUserLocation}
                      disabled={locationLoading}
                      className="w-full mb-4 py-4 px-6 cursor-pointer bg-base-100 hover:bg-primary/10 text-primary border border-primary/20 hover:border-primary/40 rounded-xl font-semibold transition flex items-center justify-center gap-3 shadow-sm hover:shadow-md disabled:opacity-70 disabled:cursor-not-allowed group"
                    >
                      {locationLoading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Acquiring Satellites...
                        </>
                      ) : formData.latitude && formData.longitude ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 text-success" />
                          Location Secured
                        </>
                      ) : (
                        <>
                          <Navigation className="w-5 h-5 group-hover:text-primary " />
                          Use My Current Location
                        </>
                      )}
                    </button>

                    {formData.latitude && formData.longitude ? (
                      <div className="bg-base-100 rounded-lg p-4 border border-success/30 flex items-center justify-between shadow-sm">
                        <div className="flex items-center gap-3">
                          <div className="bg-success/20 p-2 rounded-full">
                            <MapPin className="w-5 h-5 text-success" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-base-content">
                              Coordinates Locked
                            </p>
                            <p className="text-xs text-base-content/60 font-mono">
                              {formData.latitude.toFixed(6)},{' '}
                              {formData.longitude.toFixed(6)}
                            </p>
                          </div>
                        </div>
                        <a
                          href={`https://www.google.com/maps?q=${formData.latitude},${formData.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-medium text-primary hover:underline flex items-center gap-1"
                        >
                          Verify <ChevronRight className="w-3 h-3" />
                        </a>
                      </div>
                    ) : (
                      <div className="mt-4">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="h-px bg-primary/20 flex-1"></div>
                          <span className="text-xs text-primary/70 font-medium uppercase tracking-wider">
                            Manual Entry
                          </span>
                          <div className="h-px bg-primary/20 flex-1"></div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <input
                            type="number"
                            step="any"
                            placeholder="Latitude"
                            value={formData.latitude || ''}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                latitude: parseFloat(e.target.value) || null,
                              }))
                            }
                            className="px-3 py-2 text-sm border border-primary/20 rounded-lg focus:ring-2 focus:ring-primary outline-none bg-base-100/50 text-base-content"
                          />
                          <input
                            type="number"
                            step="any"
                            placeholder="Longitude"
                            value={formData.longitude || ''}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                longitude: parseFloat(e.target.value) || null,
                              }))
                            }
                            className="px-3 py-2 text-sm border border-primary/20 rounded-lg focus:ring-2 focus:ring-primary outline-none bg-base-100/50 text-base-content"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-6 border-t border-base-300">
                  <div className="flex items-center gap-4 mb-4 p-4 bg-warning/10 rounded-lg border border-warning/20 text-warning-content text-sm">
                    <ShieldCheck className="w-5 h-5 flex-shrink-0 text-warning" />
                    <p className="text-warning-content">
                      By submitting, you confirm that this information is
                      accurate to the best of your knowledge.
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={loading || uploadingImages}
                    className="w-full py-4 px-6 cursor-pointer bg-primary hover:bg-primary/90 text-primary-content rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
                  >
                    {loading || uploadingImages ? (
                      <>
                        <Loader2 className="w-6 h-6 animate-spin" />
                        {uploadingImages
                          ? 'Processing Images...'
                          : 'Submitting Report...'}
                      </>
                    ) : (
                      <>
                        Submit Report <ChevronRight className="w-5 h-5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddItem;
