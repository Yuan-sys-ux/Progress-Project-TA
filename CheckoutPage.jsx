import React, { useState } from "react";
import {
  Wifi,
  CheckCircle2,
  CreditCard,
  Smartphone,
  Building2,
  QrCode,
  ChevronRight,
  Shield,
  User,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const CheckoutPage = () => {
  // State Management
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
  });
  const [selectedPayment, setSelectedPayment] = useState(null);

  // Dummy Package Data
  const packageData = {
    name: "FazNet Home 20Mbps",
    speed: "20 Mbps",
    monthlyFee: 250000,
    installationFee: 150000,
    tax: 40000,
  };

  const totalAmount =
    packageData.monthlyFee + packageData.installationFee + packageData.tax;

  // Payment Methods Data
  const paymentMethods = [
    {
      id: "bca",
      name: "BCA",
      type: "Bank Transfer",
      icon: Building2,
      color: "bg-blue-50 border-blue-200",
    },
    {
      id: "mandiri",
      name: "Mandiri",
      type: "Bank Transfer",
      icon: Building2,
      color: "bg-yellow-50 border-yellow-200",
    },
    {
      id: "gopay",
      name: "GoPay",
      type: "E-Wallet",
      icon: Smartphone,
      color: "bg-green-50 border-green-200",
    },
    {
      id: "ovo",
      name: "OVO",
      type: "E-Wallet",
      icon: Smartphone,
      color: "bg-purple-50 border-purple-200",
    },
    {
      id: "qris",
      name: "QRIS",
      type: "Scan & Pay",
      icon: QrCode,
      color: "bg-orange-50 border-orange-200",
    },
  ];

  // Form Handlers
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const isFormValid = () => {
    return (
      formData.fullName && formData.phone && formData.email && formData.address
    );
  };

  const handleNextStep = () => {
    if (currentStep === 1 && isFormValid()) {
      setCurrentStep(2);
    }
  };

  const handlePayment = () => {
    if (selectedPayment) {
      setCurrentStep(3);
      // Simulate payment processing
      setTimeout(() => {
        alert(
          "Payment simulation completed! In production, this would process the actual payment.",
        );
      }, 1000);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-orange-500 p-2 rounded-lg">
                <Wifi className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-slate-800">FazNet</span>
            </div>
            <div className="flex items-center space-x-2 bg-green-50 px-4 py-2 rounded-full border border-green-200">
              <Shield className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-700">
                Secure Checkout
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Stepper */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-center">
            {/* Step 1 */}
            <div className="flex items-center">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= 1
                    ? "bg-orange-500 border-orange-500"
                    : "bg-white border-gray-300"
                }`}
              >
                {currentStep > 1 ? (
                  <CheckCircle2 className="h-6 w-6 text-white" />
                ) : (
                  <span
                    className={`text-sm font-semibold ${currentStep === 1 ? "text-white" : "text-gray-400"}`}
                  >
                    1
                  </span>
                )}
              </div>
              <span
                className={`ml-3 text-sm font-medium ${currentStep >= 1 ? "text-slate-800" : "text-gray-400"}`}
              >
                Data Diri
              </span>
            </div>

            {/* Divider */}
            <ChevronRight
              className={`mx-4 h-5 w-5 ${currentStep >= 2 ? "text-orange-500" : "text-gray-300"}`}
            />

            {/* Step 2 */}
            <div className="flex items-center">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= 2
                    ? "bg-orange-500 border-orange-500"
                    : "bg-white border-gray-300"
                }`}
              >
                {currentStep > 2 ? (
                  <CheckCircle2 className="h-6 w-6 text-white" />
                ) : (
                  <span
                    className={`text-sm font-semibold ${currentStep === 2 ? "text-white" : "text-gray-400"}`}
                  >
                    2
                  </span>
                )}
              </div>
              <span
                className={`ml-3 text-sm font-medium ${currentStep >= 2 ? "text-slate-800" : "text-gray-400"}`}
              >
                Pembayaran
              </span>
            </div>

            {/* Divider */}
            <ChevronRight
              className={`mx-4 h-5 w-5 ${currentStep >= 3 ? "text-orange-500" : "text-gray-300"}`}
            />

            {/* Step 3 */}
            <div className="flex items-center">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= 3
                    ? "bg-orange-500 border-orange-500"
                    : "bg-white border-gray-300"
                }`}
              >
                {currentStep > 3 ? (
                  <CheckCircle2 className="h-6 w-6 text-white" />
                ) : (
                  <span
                    className={`text-sm font-semibold ${currentStep === 3 ? "text-white" : "text-gray-400"}`}
                  >
                    3
                  </span>
                )}
              </div>
              <span
                className={`ml-3 text-sm font-medium ${currentStep >= 3 ? "text-slate-800" : "text-gray-400"}`}
              >
                Selesai
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Form */}
          <div className="lg:col-span-2">
            {/* Step 1: Registration Form */}
            {currentStep === 1 && (
              <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">
                  Data Diri Pelanggan
                </h2>

                <div className="space-y-5">
                  {/* Full Name */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Nama Lengkap <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Masukkan nama lengkap"
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Nomor WhatsApp/Telepon{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="08xxxxxxxxxx"
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="email@example.com"
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Alamat Instalasi <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Masukkan alamat lengkap untuk instalasi"
                        rows="4"
                        className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all resize-none"
                      />
                    </div>
                  </div>

                  {/* Next Button */}
                  <button
                    onClick={handleNextStep}
                    disabled={!isFormValid()}
                    className={`w-full py-4 rounded-lg font-semibold text-white transition-all duration-200 ${
                      isFormValid()
                        ? "bg-orange-500 hover:bg-orange-600 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        : "bg-gray-300 cursor-not-allowed"
                    }`}
                  >
                    Lanjut ke Pembayaran
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Payment Method */}
            {currentStep === 2 && (
              <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-slate-800">
                    Pilih Metode Pembayaran
                  </h2>
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="text-sm text-orange-500 hover:text-orange-600 font-medium"
                  >
                    ← Kembali
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    return (
                      <button
                        key={method.id}
                        onClick={() => setSelectedPayment(method.id)}
                        className={`p-5 rounded-xl border-2 transition-all duration-200 ${
                          selectedPayment === method.id
                            ? "border-orange-500 bg-orange-50 shadow-md transform scale-105"
                            : `${method.color} hover:shadow-md`
                        }`}
                      >
                        <div className="flex items-center space-x-4">
                          <div
                            className={`p-3 rounded-lg ${
                              selectedPayment === method.id
                                ? "bg-orange-500"
                                : "bg-white"
                            }`}
                          >
                            <Icon
                              className={`h-6 w-6 ${
                                selectedPayment === method.id
                                  ? "text-white"
                                  : "text-slate-600"
                              }`}
                            />
                          </div>
                          <div className="text-left flex-1">
                            <div className="font-semibold text-slate-800">
                              {method.name}
                            </div>
                            <div className="text-xs text-slate-500">
                              {method.type}
                            </div>
                          </div>
                          {selectedPayment === method.id && (
                            <CheckCircle2 className="h-6 w-6 text-orange-500" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Payment Info Box */}
                {selectedPayment && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <div className="flex items-start space-x-3">
                      <div className="bg-blue-500 rounded-full p-1 mt-0.5">
                        <CheckCircle2 className="h-4 w-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-blue-900">
                          Setelah pembayaran, detail instruksi akan dikirim ke
                          WhatsApp Anda
                        </p>
                        <p className="text-xs text-blue-700 mt-1">
                          Konfirmasi instalasi dalam 1x24 jam
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Success */}
            {currentStep === 3 && (
              <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 text-center">
                <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="h-12 w-12 text-green-600" />
                </div>
                <h2 className="text-3xl font-bold text-slate-800 mb-3">
                  Pembayaran Berhasil!
                </h2>
                <p className="text-slate-600 mb-6">
                  Terima kasih telah memilih FazNet. Tim kami akan segera
                  menghubungi Anda untuk proses instalasi.
                </p>
                <div className="bg-slate-50 rounded-lg p-4 mb-6">
                  <div className="text-sm text-slate-600 mb-2">
                    Invoice Number
                  </div>
                  <div className="text-2xl font-bold text-slate-800">
                    INV-{Date.now()}
                  </div>
                </div>
                <button
                  onClick={() => window.location.reload()}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-8 rounded-lg transition-all duration-200"
                >
                  Kembali ke Beranda
                </button>
              </div>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
              <h3 className="text-lg font-bold text-slate-800 mb-4 pb-4 border-b border-gray-200">
                Ringkasan Pesanan
              </h3>

              {/* Package Details */}
              <div className="mb-6">
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-4 mb-4">
                  <div className="flex items-center space-x-3 mb-2">
                    <Wifi className="h-6 w-6 text-white" />
                    <span className="text-white font-bold text-lg">
                      {packageData.name}
                    </span>
                  </div>
                  <div className="text-white text-sm opacity-90">
                    Kecepatan hingga {packageData.speed}
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Biaya Berlangganan</span>
                    <span className="font-semibold text-slate-800">
                      {formatCurrency(packageData.monthlyFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Biaya Instalasi</span>
                    <span className="font-semibold text-slate-800">
                      {formatCurrency(packageData.installationFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Pajak & Administrasi</span>
                    <span className="font-semibold text-slate-800">
                      {formatCurrency(packageData.tax)}
                    </span>
                  </div>

                  <div className="border-t border-gray-200 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-slate-800">
                        Total
                      </span>
                      <span className="text-2xl font-bold text-orange-500">
                        {formatCurrency(totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pay Now Button */}
              {currentStep === 2 && (
                <button
                  onClick={handlePayment}
                  disabled={!selectedPayment}
                  className={`w-full py-4 rounded-lg font-bold text-white transition-all duration-200 ${
                    selectedPayment
                      ? "bg-orange-500 hover:bg-orange-600 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                      : "bg-gray-300 cursor-not-allowed"
                  }`}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <CreditCard className="h-5 w-5" />
                    <span>Bayar Sekarang</span>
                  </div>
                </button>
              )}

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center justify-center space-x-4 text-xs text-slate-500">
                  <div className="flex items-center space-x-1">
                    <Shield className="h-4 w-4" />
                    <span>Secure Payment</span>
                  </div>
                  <div className="h-4 w-px bg-gray-300"></div>
                  <div className="flex items-center space-x-1">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Guaranteed Service</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-slate-500">
            <p>
              &copy; 2026 FazNet. All rights reserved. | Layanan Internet
              Terpercaya
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CheckoutPage;
