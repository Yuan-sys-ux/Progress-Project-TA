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
  Search,
  Loader2,
  Calendar,
  AlertCircle,
} from "lucide-react";

// Bill Check States
const BILL_CHECK_STATE = {
  IDLE: "IDLE",
  LOADING: "LOADING",
  ERROR: "ERROR",
  SUCCESS: "SUCCESS",
};

const CheckoutPage = ({
  selectedPackage = null,
  initialMode = "REGISTER",
  onBack = null,
}) => {
  // Mode State
  const [mode, setMode] = useState(initialMode);

  // Registration Flow State
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
  });
  const [selectedPayment, setSelectedPayment] = useState(null);

  // Bill Payment Flow State
  const [customerId, setCustomerId] = useState("");
  const [billCheckState, setBillCheckState] = useState(BILL_CHECK_STATE.IDLE);
  const [billData, setBillData] = useState(null);
  const [selectedBillPayment, setSelectedBillPayment] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  // Package Data (use selected package from landing or default)
  const packageData = selectedPackage
    ? {
        name: selectedPackage.name,
        speed: selectedPackage.speed,
        monthlyFee: selectedPackage.price,
        installationFee: selectedPackage.installationFee,
        tax: 40000,
      }
    : {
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

  // Mock API: Check Bill (Enhanced with proper structure)
  const mockCheckBill = (custId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate error for ID "00000"
        if (custId === "00000") {
          reject(new Error("ID Pelanggan tidak ditemukan"));
          return;
        }

        const bills = {
          88291: {
            customerName: "Pelanggan",
            customerId: "FAZ-88291",
            package: "Dedicated Home 50Mbps",
            period: "Februari 2026",
            dueDate: "20 Feb 2026",
            amount: 350000,
            adminFee: 2500,
            status: "UNPAID",
          },
          12345: {
            customerName: "Budi Santoso",
            customerId: "FAZ-12345",
            package: "FazNet Home 20Mbps",
            period: "Februari 2026",
            dueDate: "10 Feb 2026",
            amount: 250000,
            adminFee: 2500,
            status: "UNPAID",
          },
          67890: {
            customerName: "Siti Nurhaliza",
            customerId: "FAZ-67890",
            package: "Premium Home 100Mbps",
            period: "Februari 2026",
            dueDate: "15 Feb 2026",
            amount: 550000,
            adminFee: 2500,
            status: "UNPAID",
          },
        };

        const bill = bills[custId];
        if (bill) {
          resolve(bill);
        } else {
          reject(new Error("ID Pelanggan tidak ditemukan"));
        }
      }, 1500); // 1.5s simulation delay
    });
  };

  // Mode Switch Handler
  const handleModeSwitch = (newMode) => {
    setMode(newMode);
    setCurrentStep(1);
    setSelectedPayment(null);
    setBillData(null);
    setCustomerId("");
    setSelectedBillPayment(null);
    setBillCheckState(BILL_CHECK_STATE.IDLE);
    setErrorMessage("");
  };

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
      setTimeout(() => {
        alert("Pembayaran berhasil! Tim kami akan menghubungi Anda.");
      }, 1000);
    }
  };

  // Bill Payment Handlers
  const handleCustomerIdChange = (e) => {
    // Only allow numeric input
    const value = e.target.value.replace(/\D/g, "");
    setCustomerId(value);
    // Reset states when user modifies input
    if (billCheckState !== BILL_CHECK_STATE.IDLE) {
      setBillCheckState(BILL_CHECK_STATE.IDLE);
      setBillData(null);
      setErrorMessage("");
      setSelectedBillPayment(null);
    }
  };

  const handleCheckBill = async () => {
    // Validation: minimum 5 characters
    if (customerId.trim().length < 5) {
      setErrorMessage("ID Pelanggan harus minimal 5 digit");
      setBillCheckState(BILL_CHECK_STATE.ERROR);
      return;
    }

    setBillCheckState(BILL_CHECK_STATE.LOADING);
    setErrorMessage("");
    setBillData(null);
    setSelectedBillPayment(null);

    try {
      const result = await mockCheckBill(customerId);
      setBillData(result);
      setBillCheckState(BILL_CHECK_STATE.SUCCESS);
    } catch (error) {
      setErrorMessage(error.message);
      setBillCheckState(BILL_CHECK_STATE.ERROR);
      setBillData(null);
    }
  };

  const handleBillPayment = () => {
    if (selectedBillPayment && billData) {
      const totalAmount = billData.amount + billData.adminFee;
      alert(
        `Pembayaran tagihan ${billData.period} sebesar ${formatCurrency(totalAmount)} berhasil!`,
      );
      setBillData(null);
      setCustomerId("");
      setSelectedBillPayment(null);
      setBillCheckState(BILL_CHECK_STATE.IDLE);
      setErrorMessage("");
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
            <div className="flex items-center space-x-4">
              {onBack && (
                <button
                  onClick={onBack}
                  className="flex items-center space-x-2 px-4 py-2 text-slate-600 hover:text-orange-500 hover:bg-orange-50 rounded-lg transition-all font-medium"
                >
                  <ChevronRight className="h-5 w-5 rotate-180" />
                  <span>Kembali</span>
                </button>
              )}
              <div className="flex items-center space-x-3">
                <div className="bg-orange-500 p-2 rounded-lg">
                  <Wifi className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-slate-800">
                  FazNet
                </span>
              </div>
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

      {/* Selected Package Badge */}
      {selectedPackage && mode === "REGISTER" && (
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 border-b border-orange-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="bg-orange-500 p-2 rounded-lg">
                  <CheckCircle2 className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-orange-900">
                    Pilihan Bagus! Anda memilih:{" "}
                    <span className="font-bold">{selectedPackage.name}</span>
                  </p>
                  <p className="text-xs text-orange-700">
                    {selectedPackage.speed} •{" "}
                    {formatCurrency(selectedPackage.price)}/bulan
                  </p>
                </div>
              </div>
              <button
                onClick={onBack}
                className="text-sm text-orange-600 hover:text-orange-700 font-medium"
              >
                Ganti Paket
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mode Toggle Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1">
            <button
              onClick={() => handleModeSwitch("REGISTER")}
              className={`flex-1 sm:flex-initial sm:px-8 py-4 font-semibold transition-all duration-200 border-b-4 ${
                mode === "REGISTER"
                  ? "border-orange-500 text-orange-500 bg-orange-50"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <Wifi className="h-5 w-5" />
                <span>Pasang Baru</span>
              </div>
            </button>
            <button
              onClick={() => handleModeSwitch("PAY_BILL")}
              className={`flex-1 sm:flex-initial sm:px-8 py-4 font-semibold transition-all duration-200 border-b-4 ${
                mode === "PAY_BILL"
                  ? "border-orange-500 text-orange-500 bg-orange-50"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <CreditCard className="h-5 w-5" />
                <span>Bayar Tagihan</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Stepper - Only for Registration */}
      {mode === "REGISTER" && (
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-center">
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

              <ChevronRight
                className={`mx-4 h-5 w-5 ${currentStep >= 2 ? "text-orange-500" : "text-gray-300"}`}
              />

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

              <ChevronRight
                className={`mx-4 h-5 w-5 ${currentStep >= 3 ? "text-orange-500" : "text-gray-300"}`}
              />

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
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* REGISTRATION MODE */}
          {mode === "REGISTER" && (
            <>
              <div className="lg:col-span-2">
                {currentStep === 1 && (
                  <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
                    <h2 className="text-2xl font-bold text-slate-800 mb-6">
                      Data Diri Pelanggan
                    </h2>

                    <div className="space-y-5">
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

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Alamat Instalasi{" "}
                          <span className="text-red-500">*</span>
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

                    {selectedPayment && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                        <div className="flex items-start space-x-3">
                          <div className="bg-blue-500 rounded-full p-1 mt-0.5">
                            <CheckCircle2 className="h-4 w-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-blue-900">
                              Setelah pembayaran, detail instruksi akan dikirim
                              ke WhatsApp Anda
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

              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
                  <h3 className="text-lg font-bold text-slate-800 mb-4 pb-4 border-b border-gray-200">
                    Ringkasan Pesanan
                  </h3>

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

                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-600">
                          Biaya Berlangganan
                        </span>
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
                        <span className="text-slate-600">
                          Pajak & Administrasi
                        </span>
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
            </>
          )}

          {/* BILL PAYMENT MODE */}
          {mode === "PAY_BILL" && (
            <>
              <div className="lg:col-span-2">
                {/* Bill Checker Component - IDLE & LOADING & ERROR States */}
                {billCheckState !== BILL_CHECK_STATE.SUCCESS && (
                  <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
                    <div className="flex items-center space-x-3 mb-6">
                      <div className="bg-orange-100 p-3 rounded-lg">
                        <Search className="h-6 w-6 text-orange-500" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                          Cek Tagihan
                        </h2>
                        <p className="text-sm text-slate-500">
                          Masukkan ID Pelanggan untuk melihat tagihan Anda
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          ID Pelanggan <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <input
                            type="text"
                            inputMode="numeric"
                            value={customerId}
                            onChange={handleCustomerIdChange}
                            placeholder="Masukkan 5 digit ID (contoh: 88291)"
                            maxLength="10"
                            disabled={
                              billCheckState === BILL_CHECK_STATE.LOADING
                            }
                            className={`w-full pl-11 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-lg font-mono tracking-wider ${
                              billCheckState === BILL_CHECK_STATE.ERROR
                                ? "border-red-300 bg-red-50"
                                : "border-gray-300"
                            } ${
                              billCheckState === BILL_CHECK_STATE.LOADING
                                ? "bg-gray-50 cursor-not-allowed"
                                : ""
                            }`}
                          />
                        </div>
                        {customerId.length > 0 && customerId.length < 5 && (
                          <p className="text-xs text-amber-600 mt-1 flex items-center space-x-1">
                            <AlertCircle className="h-3 w-3" />
                            <span>Minimal 5 digit</span>
                          </p>
                        )}
                      </div>

                      {/* Error State */}
                      {billCheckState === BILL_CHECK_STATE.ERROR &&
                        errorMessage && (
                          <div className="bg-red-50 border border-red-200 rounded-lg p-4 animate-fade-in">
                            <div className="flex items-start space-x-3">
                              <div className="bg-red-500 rounded-full p-1">
                                <AlertCircle className="h-4 w-4 text-white" />
                              </div>
                              <div className="flex-1">
                                <p className="text-sm font-semibold text-red-900">
                                  {errorMessage}
                                </p>
                                <p className="text-xs text-red-700 mt-1">
                                  Periksa kembali ID Pelanggan Anda atau hubungi
                                  customer service.
                                </p>
                              </div>
                            </div>
                          </div>
                        )}

                      {/* Loading State */}
                      {billCheckState === BILL_CHECK_STATE.LOADING && (
                        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 animate-pulse">
                          <div className="flex items-center space-x-3">
                            <Loader2 className="h-5 w-5 text-orange-500 animate-spin" />
                            <div className="flex-1">
                              <p className="text-sm font-medium text-orange-900">
                                Memuat data tagihan...
                              </p>
                              <p className="text-xs text-orange-700 mt-1">
                                Mohon tunggu sebentar
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      <button
                        onClick={handleCheckBill}
                        disabled={
                          billCheckState === BILL_CHECK_STATE.LOADING ||
                          customerId.trim().length < 5
                        }
                        className={`w-full py-4 rounded-lg font-semibold text-white transition-all duration-200 ${
                          billCheckState === BILL_CHECK_STATE.LOADING ||
                          customerId.trim().length < 5
                            ? "bg-gray-300 cursor-not-allowed"
                            : "bg-orange-500 hover:bg-orange-600 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                        }`}
                      >
                        {billCheckState === BILL_CHECK_STATE.LOADING ? (
                          <div className="flex items-center justify-center space-x-2">
                            <Loader2 className="h-5 w-5 animate-spin" />
                            <span>Memuat...</span>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center space-x-2">
                            <Search className="h-5 w-5" />
                            <span>Cek Tagihan</span>
                          </div>
                        )}
                      </button>

                      {/* Info Box */}
                      <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-start space-x-3">
                          <div className="bg-blue-500 rounded-full p-1 mt-0.5">
                            <AlertCircle className="h-4 w-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-blue-900 mb-2">
                              💡 Demo ID Pelanggan:
                            </p>
                            <div className="space-y-1">
                              <p className="text-xs text-blue-800">
                                •{" "}
                                <span className="font-mono font-bold">
                                  88291
                                </span>{" "}
                                - Daffa <Hebat></Hebat> (Rp 352.500)
                              </p>
                              <p className="text-xs text-blue-800">
                                •{" "}
                                <span className="font-mono font-bold">
                                  12345
                                </span>{" "}
                                - Budi Santoso (Rp 252.500)
                              </p>
                              <p className="text-xs text-blue-800">
                                •{" "}
                                <span className="font-mono font-bold">
                                  67890
                                </span>{" "}
                                - Siti Nurhaliza (Rp 552.500)
                              </p>
                              <p className="text-xs text-red-800 mt-2">
                                •{" "}
                                <span className="font-mono font-bold">
                                  00000
                                </span>{" "}
                                - Test Error State
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* SUCCESS State - Bill Details Card (Invoice Style) */}
                {billCheckState === BILL_CHECK_STATE.SUCCESS && billData && (
                  <>
                    <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 mb-6 animate-fade-in">
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center space-x-3">
                          <div className="bg-green-100 p-2 rounded-lg">
                            <CheckCircle2 className="h-6 w-6 text-green-600" />
                          </div>
                          <div>
                            <h2 className="text-2xl font-bold text-slate-800">
                              Tagihan Ditemukan
                            </h2>
                            <p className="text-sm text-slate-500">
                              Detail pembayaran bulan ini
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setBillData(null);
                            setBillCheckState(BILL_CHECK_STATE.IDLE);
                            setCustomerId("");
                            setSelectedBillPayment(null);
                          }}
                          className="text-sm text-orange-500 hover:text-orange-600 font-medium flex items-center space-x-1 transition-colors"
                        >
                          <span>← Cari Lagi</span>
                        </button>
                      </div>

                      {/* Mini Invoice Card */}
                      <div className="bg-gradient-to-br from-orange-50 via-white to-orange-50 rounded-xl p-6 border-2 border-orange-200 shadow-md">
                        {/* Header Section */}
                        <div className="border-b-2 border-dashed border-orange-200 pb-4 mb-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="text-xs uppercase tracking-wide text-slate-500 mb-1">
                                Nama Pelanggan
                              </p>
                              <p className="text-xl font-bold text-slate-800">
                                {billData.customerName}
                              </p>
                              <p className="text-sm text-slate-600 mt-1">
                                ID:{" "}
                                <span className="font-mono font-semibold text-orange-600">
                                  {billData.customerId}
                                </span>
                              </p>
                            </div>
                            <div className="text-right">
                              <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-red-100 text-red-600 border border-red-200">
                                {billData.status}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Body Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="bg-white rounded-lg p-4 border border-slate-200">
                            <p className="text-xs uppercase tracking-wide text-slate-500 mb-1">
                              Paket Layanan
                            </p>
                            <p className="text-base font-semibold text-slate-800">
                              {billData.package}
                            </p>
                          </div>
                          <div className="bg-white rounded-lg p-4 border border-slate-200">
                            <p className="text-xs uppercase tracking-wide text-slate-500 mb-1">
                              Periode Tagihan
                            </p>
                            <div className="flex items-center space-x-2">
                              <Calendar className="h-4 w-4 text-orange-500" />
                              <p className="text-base font-semibold text-slate-800">
                                {billData.period}
                              </p>
                            </div>
                          </div>
                          <div className="bg-white rounded-lg p-4 border border-slate-200">
                            <p className="text-xs uppercase tracking-wide text-slate-500 mb-1">
                              Jatuh Tempo
                            </p>
                            <p className="text-base font-semibold text-red-600">
                              {billData.dueDate}
                            </p>
                          </div>
                          <div className="bg-white rounded-lg p-4 border border-slate-200">
                            <p className="text-xs uppercase tracking-wide text-slate-500 mb-1">
                              Biaya Layanan
                            </p>
                            <p className="text-base font-semibold text-slate-800">
                              {formatCurrency(billData.amount)}
                            </p>
                          </div>
                        </div>

                        {/* Footer Section - Total */}
                        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-5 mt-4">
                          <div className="flex justify-between items-end">
                            <div>
                              <p className="text-xs uppercase tracking-wide text-orange-100 mb-1">
                                Total Pembayaran
                              </p>
                              <p className="text-xs text-orange-200">
                                Termasuk biaya admin:{" "}
                                {formatCurrency(billData.adminFee)}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                                {formatCurrency(
                                  billData.amount + billData.adminFee,
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Payment Method Selection - Only shown after successful bill lookup */}
                    <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 animate-fade-in">
                      <div className="flex items-center space-x-3 mb-6">
                        <div className="bg-orange-100 p-2 rounded-lg">
                          <CreditCard className="h-5 w-5 text-orange-500" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-800">
                          Pilih Metode Pembayaran
                        </h2>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {paymentMethods.map((method) => {
                          const Icon = method.icon;
                          return (
                            <button
                              key={method.id}
                              onClick={() => setSelectedBillPayment(method.id)}
                              className={`p-5 rounded-xl border-2 transition-all duration-200 ${
                                selectedBillPayment === method.id
                                  ? "border-orange-500 bg-orange-50 shadow-md transform scale-105"
                                  : `${method.color} hover:shadow-md`
                              }`}
                            >
                              <div className="flex items-center space-x-4">
                                <div
                                  className={`p-3 rounded-lg ${
                                    selectedBillPayment === method.id
                                      ? "bg-orange-500"
                                      : "bg-white"
                                  }`}
                                >
                                  <Icon
                                    className={`h-6 w-6 ${
                                      selectedBillPayment === method.id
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
                                {selectedBillPayment === method.id && (
                                  <CheckCircle2 className="h-6 w-6 text-orange-500" />
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
                  <h3 className="text-lg font-bold text-slate-800 mb-4 pb-4 border-b border-gray-200">
                    Informasi Pembayaran
                  </h3>

                  {!billData ? (
                    <div className="text-center py-8">
                      <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="h-8 w-8 text-slate-400" />
                      </div>
                      <p className="text-sm text-slate-500">
                        Masukkan Customer ID untuk melihat detail tagihan
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-4 mb-4">
                        <div className="flex items-center space-x-3 mb-2">
                          <CreditCard className="h-6 w-6 text-white" />
                          <span className="text-white font-bold text-lg">
                            Tagihan Bulanan
                          </span>
                        </div>
                        <div className="text-white text-sm opacity-90">
                          {billData.period}
                        </div>
                      </div>

                      <div className="space-y-3 mb-6">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Biaya Layanan</span>
                          <span className="font-semibold text-slate-800">
                            {formatCurrency(billData.amount)}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-600">Biaya Admin</span>
                          <span className="font-semibold text-slate-800">
                            {formatCurrency(billData.adminFee)}
                          </span>
                        </div>

                        <div className="border-t border-gray-200 pt-3">
                          <div className="flex justify-between items-center">
                            <span className="text-lg font-bold text-slate-800">
                              Total
                            </span>
                            <span className="text-2xl font-bold text-orange-500">
                              {formatCurrency(
                                billData.amount + billData.adminFee,
                              )}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={handleBillPayment}
                        disabled={!selectedBillPayment}
                        className={`w-full py-4 rounded-lg font-bold text-white transition-all duration-200 ${
                          selectedBillPayment
                            ? "bg-orange-500 hover:bg-orange-600 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                            : "bg-gray-300 cursor-not-allowed"
                        }`}
                      >
                        <div className="flex items-center justify-center space-x-2">
                          <CreditCard className="h-5 w-5" />
                          <span>Bayar Tagihan</span>
                        </div>
                      </button>

                      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <p className="text-xs text-blue-800">
                          💡 Pembayaran akan diproses secara otomatis
                        </p>
                      </div>
                    </>
                  )}

                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="flex items-center justify-center space-x-4 text-xs text-slate-500">
                      <div className="flex items-center space-x-1">
                        <Shield className="h-4 w-4" />
                        <span>Secure Payment</span>
                      </div>
                      <div className="h-4 w-px bg-gray-300"></div>
                      <div className="flex items-center space-x-1">
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Instant Process</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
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
