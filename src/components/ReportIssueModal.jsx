import React, { useState } from "react";
import {
  X,
  AlertTriangle,
  TrendingDown,
  Wrench,
  HelpCircle,
  Upload,
  Camera,
} from "lucide-react";
import { ticketCategories } from "../dataService";

const ReportIssueModal = ({ onClose, onSubmit, currentUser }) => {
  const [formData, setFormData] = useState({
    category: "",
    description: "",
    address: currentUser?.address || "",
    photo: null,
  });

  const [photoPreview, setPhotoPreview] = useState(null);

  const categoryIcons = {
    AlertTriangle: AlertTriangle,
    TrendingDown: TrendingDown,
    Wrench: Wrench,
    HelpCircle: HelpCircle,
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Mock upload - just store filename
      setFormData({ ...formData, photo: file.name });
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.category || !formData.description) {
      alert("Mohon lengkapi kategori dan deskripsi masalah!");
      return;
    }
    onSubmit(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-rose-500 to-pink-500 text-white p-6 rounded-t-2xl flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold flex items-center space-x-2">
              <AlertTriangle className="h-6 w-6" />
              <span>Lapor Gangguan</span>
            </h2>
            <p className="text-rose-100 text-sm mt-1">
              Laporkan masalah internet Anda
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-rose-600 rounded-lg transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Category Selection */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Kategori Masalah *
            </label>
            <div className="grid grid-cols-2 gap-3">
              {ticketCategories.map((cat) => {
                const IconComponent = categoryIcons[cat.icon];
                return (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, category: cat.value })
                    }
                    className={`p-4 rounded-xl border-2 transition-all ${
                      formData.category === cat.value
                        ? "border-rose-500 bg-rose-50 text-rose-700"
                        : "border-slate-200 hover:border-rose-300 text-slate-600"
                    }`}
                  >
                    <IconComponent className="h-6 w-6 mx-auto mb-2" />
                    <span className="text-sm font-medium">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Deskripsi Masalah *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Jelaskan masalah yang Anda alami secara detail..."
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-rose-500 focus:outline-none transition-colors resize-none"
              rows="4"
            />
            <p className="text-xs text-slate-500 mt-1">
              Contoh: Internet mati sejak pagi, lampu indikator modem merah
            </p>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Alamat Lokasi
            </label>
            <input
              type="text"
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              placeholder="Alamat lengkap"
              className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-rose-500 focus:outline-none transition-colors"
            />
          </div>

          {/* Photo Upload */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Foto Pendukung (Opsional)
            </label>
            {!photoPreview ? (
              <label className="block cursor-pointer">
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center hover:border-rose-400 hover:bg-rose-50 transition-all">
                  <Camera className="h-12 w-12 mx-auto text-slate-400 mb-2" />
                  <p className="text-sm text-slate-600 font-medium">
                    Klik untuk upload foto
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    PNG, JPG hingga 5MB
                  </p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            ) : (
              <div className="relative">
                <img
                  src={photoPreview}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => {
                    setPhotoPreview(null);
                    setFormData({ ...formData, photo: null });
                  }}
                  className="absolute top-2 right-2 p-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex space-x-3">
              <AlertTriangle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-semibold mb-1">
                  Tim teknis kami akan segera menghubungi Anda
                </p>
                <p className="text-blue-700">
                  Estimasi waktu respons: 1-2 jam (jam kerja)
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all transform hover:scale-105"
            >
              Kirim Laporan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReportIssueModal;
