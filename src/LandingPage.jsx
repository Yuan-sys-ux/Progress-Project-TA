import React, { useState } from "react";
import {
  Wifi,
  CheckCircle2,
  Shield,
  Zap,
  TrendingUp,
  Users,
  Menu,
  X,
  ArrowRight,
  Star,
  Clock,
  Headphones,
} from "lucide-react";

const LandingPage = ({
  packages,
  onSelectPackage,
  onRegister,
  onLogin,
  selectedPackage,
  showToast,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [registerForm, setRegisterForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });

  // Open registration modal when package is selected
  React.useEffect(() => {
    if (selectedPackage) {
      setShowRegisterModal(true);
    }
  }, [selectedPackage]);

  const scrollToPricing = () => {
    const pricingSection = document.getElementById("pricing");
    pricingSection?.scrollIntoView({ behavior: "smooth" });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const success = onLogin(loginForm.username, loginForm.password);
    if (success) {
      setShowLoginModal(false);
      setLoginForm({ username: "", password: "" });
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    if (!selectedPackage) {
      showToast("Please select a package first", "error");
      return;
    }
    onRegister(registerForm, selectedPackage);
    setShowRegisterModal(false);
    setRegisterForm({ fullName: "", email: "", phone: "", address: "" });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen">
      {/* Sticky Glassmorphism Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3 cursor-pointer">
              <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-2 rounded-lg">
                <Wifi className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                FazNet
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6">
              <a
                href="#hero"
                className="text-slate-700 hover:text-orange-500 font-medium transition-colors"
              >
                Beranda
              </a>
              <a
                href="#pricing"
                className="text-slate-700 hover:text-orange-500 font-medium transition-colors"
              >
                Paket
              </a>
              <a
                href="#features"
                className="text-slate-700 hover:text-orange-500 font-medium transition-colors"
              >
                Fitur
              </a>

              <button
                onClick={() => setShowLoginModal(true)}
                className="px-4 py-2 border-2 border-orange-500 text-orange-500 rounded-lg font-semibold hover:bg-orange-50 transition-all"
              >
                Login
              </button>

              <button
                onClick={scrollToPricing}
                className="px-6 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105"
              >
                Daftar Sekarang
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6 text-slate-700" />
              ) : (
                <Menu className="h-6 w-6 text-slate-700" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-3 border-t border-gray-200">
              <a
                href="#hero"
                className="block text-slate-700 hover:text-orange-500 font-medium py-2"
              >
                Beranda
              </a>
              <a
                href="#pricing"
                className="block text-slate-700 hover:text-orange-500 font-medium py-2"
              >
                Paket
              </a>
              <a
                href="#features"
                className="block text-slate-700 hover:text-orange-500 font-medium py-2"
              >
                Fitur
              </a>
              <button
                onClick={() => setShowLoginModal(true)}
                className="w-full px-4 py-2 border-2 border-orange-500 text-orange-500 rounded-lg font-semibold"
              >
                Login
              </button>
              <button
                onClick={scrollToPricing}
                className="w-full px-6 py-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-lg font-semibold"
              >
                Daftar Sekarang
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        className="relative overflow-hidden bg-gradient-to-b from-white to-slate-50 pt-20 pb-32"
      >
        {/* Abstract Gradient Blob */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-orange-400/20 to-amber-400/20 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-orange-300/20 to-amber-300/20 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-in">
              <div className="inline-flex items-center space-x-2 bg-orange-100 px-4 py-2 rounded-full">
                <Zap className="h-4 w-4 text-orange-500" />
                <span className="text-sm font-semibold text-orange-600">
                  #1 Provider Internet Terpercaya
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
                Internet Tanpa Batas,{" "}
                <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                  Koneksi Tanpa Batas
                </span>
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed">
                Solusi internet cepat untuk rumah dan bisnis Anda. Stabil,
                terjangkau, dan dukungan 24/7. Nikmati streaming, gaming, dan
                bekerja tanpa hambatan.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={scrollToPricing}
                  className="group px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-xl font-bold text-lg hover:shadow-xl transition-all transform hover:scale-105"
                >
                  <span className="flex items-center justify-center space-x-2">
                    <span>Lihat Paket</span>
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>

                <button
                  onClick={() => setShowLoginModal(true)}
                  className="px-8 py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-xl font-bold text-lg hover:border-orange-500 hover:text-orange-500 transition-all"
                >
                  Sudah Punya Akun? Login
                </button>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-8 pt-8 border-t border-slate-200">
                <div>
                  <div className="text-3xl font-bold text-slate-900">50K+</div>
                  <div className="text-sm text-slate-600">Pelanggan Aktif</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900">99.9%</div>
                  <div className="text-sm text-slate-600">Uptime Guarantee</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900">24/7</div>
                  <div className="text-sm text-slate-600">Customer Support</div>
                </div>
              </div>
            </div>

            {/* Right Visual - Abstract Network */}
            <div className="hidden lg:block relative">
              <div className="relative w-full h-[500px]">
                {/* Central Hub */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-orange-500 to-amber-500 rounded-3xl rotate-12 flex items-center justify-center shadow-2xl animate-pulse">
                  <Wifi className="h-16 w-16 text-white" />
                </div>

                {/* Floating Cards */}
                <div className="absolute top-10 left-10 bg-white rounded-xl p-4 shadow-lg border border-slate-200 animate-float">
                  <Zap className="h-8 w-8 text-orange-500" />
                  <div className="text-xs font-semibold text-slate-700 mt-2">
                    Super Fast
                  </div>
                </div>

                <div className="absolute top-20 right-10 bg-white rounded-xl p-4 shadow-lg border border-slate-200 animate-float-delay">
                  <Shield className="h-8 w-8 text-orange-500" />
                  <div className="text-xs font-semibold text-slate-700 mt-2">
                    Secure
                  </div>
                </div>

                <div className="absolute bottom-20 left-20 bg-white rounded-xl p-4 shadow-lg border border-slate-200 animate-float">
                  <CheckCircle2 className="h-8 w-8 text-orange-500" />
                  <div className="text-xs font-semibold text-slate-700 mt-2">
                    Reliable
                  </div>
                </div>

                <div className="absolute bottom-10 right-20 bg-white rounded-xl p-4 shadow-lg border border-slate-200 animate-float-delay">
                  <TrendingUp className="h-8 w-8 text-orange-500" />
                  <div className="text-xs font-semibold text-slate-700 mt-2">
                    Affordable
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">
              Kenapa Memilih FazNet?
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Kami berkomitmen memberikan layanan internet terbaik dengan
              teknologi terkini dan dukungan pelanggan yang luar biasa.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group p-8 rounded-2xl border-2 border-slate-200 hover:border-orange-500 hover:shadow-xl transition-all bg-white">
              <div className="bg-orange-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Kecepatan Luar Biasa
              </h3>
              <p className="text-slate-600">
                Nikmati kecepatan internet hingga 100 Mbps untuk streaming,
                gaming, dan bekerja tanpa lag.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group p-8 rounded-2xl border-2 border-slate-200 hover:border-orange-500 hover:shadow-xl transition-all bg-white">
              <div className="bg-orange-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Koneksi Stabil & Aman
              </h3>
              <p className="text-slate-600">
                Teknologi fiber optic dengan uptime 99.9% dan keamanan data
                terjamin.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group p-8 rounded-2xl border-2 border-slate-200 hover:border-orange-500 hover:shadow-xl transition-all bg-white">
              <div className="bg-orange-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Headphones className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Dukungan 24/7
              </h3>
              <p className="text-slate-600">
                Tim support kami siap membantu Anda kapan saja, di mana saja,
                dengan respons cepat.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="group p-8 rounded-2xl border-2 border-slate-200 hover:border-orange-500 hover:shadow-xl transition-all bg-white">
              <div className="bg-orange-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                50K+ Pelanggan Puas
              </h3>
              <p className="text-slate-600">
                Bergabunglah dengan ribuan keluarga Indonesia yang telah
                mempercayai FazNet.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="group p-8 rounded-2xl border-2 border-slate-200 hover:border-orange-500 hover:shadow-xl transition-all bg-white">
              <div className="bg-orange-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <TrendingUp className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Harga Terjangkau
              </h3>
              <p className="text-slate-600">
                Paket internet berkualitas dengan harga yang ramah di kantong.
                Tidak ada biaya tersembunyi.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="group p-8 rounded-2xl border-2 border-slate-200 hover:border-orange-500 hover:shadow-xl transition-all bg-white">
              <div className="bg-orange-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Clock className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Instalasi Cepat
              </h3>
              <p className="text-slate-600">
                Proses instalasi hanya 1x24 jam setelah pembayaran. Langsung
                terhubung dan online!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        className="py-20 bg-gradient-to-b from-slate-50 to-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-orange-100 px-4 py-2 rounded-full mb-4">
              <Star className="h-4 w-4 text-orange-500" />
              <span className="text-sm font-semibold text-orange-600">
                Paket Pilihan Terbaik
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Pilih Paket yang Sesuai
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Semua paket sudah termasuk unlimited quota dan dukungan 24/7.
              Pilihan bagus!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {packages.map((pkg, index) => (
              <div
                key={pkg.id}
                className={`relative bg-white rounded-2xl border-2 p-8 transition-all duration-300 hover:shadow-2xl ${
                  pkg.recommended
                    ? "border-orange-500 shadow-xl md:scale-105 z-10"
                    : "border-slate-200 hover:border-orange-300"
                }`}
              >
                {/* Most Popular Badge */}
                {pkg.recommended && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                      ⭐ Most Popular
                    </div>
                  </div>
                )}

                {/* Package Header */}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    {pkg.name}
                  </h3>
                  <div className="text-5xl font-bold bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent mb-2">
                    {pkg.speed}
                  </div>
                  <div className="text-3xl font-bold text-slate-900">
                    {formatCurrency(pkg.price)}
                    <span className="text-base text-slate-600 font-normal">
                      /bulan
                    </span>
                  </div>
                  <div className="text-sm text-slate-500 mt-1">
                    + {formatCurrency(pkg.installationFee)} instalasi (sekali)
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <CheckCircle2 className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => onSelectPackage(pkg)}
                  className={`w-full py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 ${
                    pkg.recommended
                      ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg hover:shadow-xl"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  Pilih Paket Ini
                </button>
              </div>
            ))}
          </div>

          {/* Trust Badge */}
          <div className="mt-12 text-center">
            <p className="text-slate-600 text-sm">
              ✓ Gratis konsultasi | ✓ Tanpa kontrak tahunan | ✓ Money-back
              guarantee
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-amber-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Siap Upgrade Internet Anda?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Bergabunglah dengan ribuan keluarga yang sudah merasakan internet
            tanpa batas.
          </p>
          <button
            onClick={scrollToPricing}
            className="px-10 py-5 bg-white text-orange-500 rounded-xl font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105"
          >
            Mulai Sekarang
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-2 rounded-lg">
                  <Wifi className="h-6 w-6 text-white" />
                </div>
                <span className="text-2xl font-bold">FazNet</span>
              </div>
              <p className="text-slate-400 max-w-md">
                Penyedia layanan internet terpercaya untuk rumah dan bisnis
                Anda. Kecepatan, stabilitas, dan dukungan terbaik.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="font-bold mb-4">Perusahaan</h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a
                    href="#"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Tentang Kami
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Karir
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Blog
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Dukungan</h4>
              <ul className="space-y-2 text-slate-400">
                <li>
                  <a
                    href="#"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Help Center
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Kontak
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-orange-500 transition-colors"
                  >
                    Syarat & Ketentuan
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>
              &copy; 2026 FazNet. All rights reserved. Layanan Internet
              Terpercaya Indonesia.
            </p>
          </div>
        </div>
      </footer>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 animate-fade-in">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-slate-900 mb-2">
                Welcome Back
              </h2>
              <p className="text-slate-600">Login to access your dashboard</p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Username
                </label>
                <input
                  type="text"
                  value={loginForm.username}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, username: e.target.value })
                  }
                  placeholder="Enter your username"
                  required
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500 focus:ring-opacity-20 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) =>
                    setLoginForm({ ...loginForm, password: e.target.value })
                  }
                  placeholder="Enter your password"
                  required
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500 focus:ring-opacity-20 transition-all"
                />
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs">
                <p className="font-semibold text-blue-900 mb-2">
                  Demo Accounts:
                </p>
                <p className="text-blue-800">
                  Admin: <span className="font-mono">admin / admin123</span>
                </p>
                <p className="text-blue-800">
                  Tech: <span className="font-mono">tech1 / tech123</span>
                </p>
                <p className="text-blue-800">
                  Customer:{" "}
                  <span className="font-mono">customer1 / cust123</span>
                </p>
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowLoginModal(false);
                    setLoginForm({ username: "", password: "" });
                  }}
                  className="flex-1 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-lg font-semibold transition-all"
                >
                  Login
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Registration Modal */}
      {showRegisterModal && selectedPackage && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 my-8 animate-fade-in">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-slate-900 mb-2">
                Complete Your Order
              </h2>
              <p className="text-slate-600">
                You selected:{" "}
                <span className="font-bold text-orange-500">
                  {selectedPackage.name}
                </span>
              </p>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={registerForm.fullName}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      fullName: e.target.value,
                    })
                  }
                  placeholder="Enter your full name"
                  required
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500 focus:ring-opacity-20 transition-all"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={registerForm.email}
                    onChange={(e) =>
                      setRegisterForm({
                        ...registerForm,
                        email: e.target.value,
                      })
                    }
                    placeholder="your@email.com"
                    required
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500 focus:ring-opacity-20 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    value={registerForm.phone}
                    onChange={(e) =>
                      setRegisterForm({
                        ...registerForm,
                        phone: e.target.value,
                      })
                    }
                    placeholder="08xxxxxxxxxx"
                    required
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500 focus:ring-opacity-20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Installation Address *
                </label>
                <textarea
                  value={registerForm.address}
                  onChange={(e) =>
                    setRegisterForm({
                      ...registerForm,
                      address: e.target.value,
                    })
                  }
                  placeholder="Enter complete address for installation"
                  required
                  rows="3"
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500 focus:ring-opacity-20 transition-all resize-none"
                />
              </div>

              <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-4">
                <p className="text-sm font-semibold text-orange-900 mb-2">
                  Order Summary:
                </p>
                <div className="space-y-1 text-sm text-orange-800">
                  <div className="flex justify-between">
                    <span>Package:</span>
                    <span className="font-semibold">
                      {selectedPackage.name} ({selectedPackage.speed})
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Monthly:</span>
                    <span className="font-semibold">
                      {formatCurrency(selectedPackage.price)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Installation:</span>
                    <span className="font-semibold">
                      {formatCurrency(selectedPackage.installationFee)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowRegisterModal(false);
                    setRegisterForm({
                      fullName: "",
                      email: "",
                      phone: "",
                      address: "",
                    });
                  }}
                  className="flex-1 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-lg font-semibold transition-all"
                >
                  Submit Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
