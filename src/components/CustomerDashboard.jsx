import React, { useState } from "react";
import {
  Wifi,
  Clock,
  CheckCircle2,
  LogOut,
  User,
  Package,
  CreditCard,
  TrendingUp,
  AlertCircle,
  Calendar,
  Phone,
  Mail,
  AlertTriangle,
  Wrench,
} from "lucide-react";
import {
  formatCurrency,
  formatDate,
  getStatusColor,
  getStatusLabel,
  getTicketStatusColor,
  getTicketStatusLabel,
} from "../dataService";
import ReportIssueModal from "./ReportIssueModal";

const CustomerDashboard = ({
  currentUser,
  orders,
  bills,
  tickets,
  onPayBill,
  onReportIssue,
  onLogout,
  showToast,
}) => {
  const [activeTab, setActiveTab] = useState("tracker"); // 'tracker' | 'bills' | 'tickets'
  const [showReportModal, setShowReportModal] = useState(false);

  const myOrders = orders.filter((o) => o.customerId === currentUser.id);
  const myBills = bills.filter((b) => b.customerId === currentUser.id);
  const myTickets = tickets.filter((t) => t.customerId === currentUser.id);
  const currentOrder =
    myOrders.length > 0 ? myOrders[myOrders.length - 1] : null;
  const unpaidBills = myBills.filter((b) => b.status === "UNPAID");
  const openTickets = myTickets.filter((t) => t.status !== "RESOLVED");

  const handlePayBill = (billId) => {
    onPayBill(billId);
    showToast("Pembayaran berhasil! Terima kasih.", "success");
  };

  // Tracker Stepper
  const getStepStatus = (step) => {
    if (!currentOrder) return "pending";

    const statusOrder = {
      PENDING: 1,
      ASSIGNED: 2,
      INSTALLED: 3,
      ACTIVE: 4,
    };

    const currentLevel = statusOrder[currentOrder.status] || 0;

    if (step <= currentLevel) return "completed";
    if (step === currentLevel + 1) return "current";
    return "pending";
  };

  const steps = [
    { id: 1, label: "Order Submitted", icon: Package },
    { id: 2, label: "Technician Assigned", icon: User },
    { id: 3, label: "Installation Complete", icon: CheckCircle2 },
    { id: 4, label: "Service Active", icon: Wifi },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-2 rounded-lg">
                <Wifi className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">FazNet</h1>
                <p className="text-xs text-slate-500">Customer Portal</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-900">
                  {currentUser.name}
                </p>
                <p className="text-xs text-slate-500">
                  {currentUser.customerId || currentUser.email}
                </p>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <LogOut className="h-4 w-4" />
                <span className="text-sm font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab("tracker")}
              className={`flex-1 sm:flex-initial sm:px-8 py-4 font-semibold transition-all duration-200 border-b-4 ${
                activeTab === "tracker"
                  ? "border-orange-500 text-orange-500 bg-orange-50"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Installation Tracker</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab("bills")}
              className={`flex-1 sm:flex-initial sm:px-8 py-4 font-semibold transition-all duration-200 border-b-4 ${
                activeTab === "bills"
                  ? "border-orange-500 text-orange-500 bg-orange-50"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <CreditCard className="h-5 w-5" />
                <span>My Bills</span>
                {unpaidBills.length > 0 && (
                  <span className="px-2 py-0.5 bg-red-500 text-white rounded-full text-xs font-bold">
                    {unpaidBills.length}
                  </span>
                )}
              </div>
            </button>
            <button
              onClick={() => setActiveTab("tickets")}
              className={`flex-1 sm:flex-initial sm:px-8 py-4 font-semibold transition-all duration-200 border-b-4 ${
                activeTab === "tickets"
                  ? "border-rose-500 text-rose-500 bg-rose-50"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <AlertTriangle className="h-5 w-5" />
                <span>Support</span>
                {openTickets.length > 0 && (
                  <span className="px-2 py-0.5 bg-rose-500 text-white rounded-full text-xs font-bold">
                    {openTickets.length}
                  </span>
                )}
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Installation Tracker Tab */}
        {activeTab === "tracker" && (
          <div>
            {!currentOrder ? (
              <div className="bg-white rounded-xl p-12 text-center border-2 border-dashed border-slate-200">
                <Package className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  No Active Orders
                </h3>
                <p className="text-slate-500">
                  You haven't registered for any package yet.
                </p>
              </div>
            ) : (
              <>
                {/* Current Status Card */}
                <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-6 mb-8 shadow-xl">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-orange-100 text-sm font-medium">
                        Current Status
                      </p>
                      <h2 className="text-3xl font-bold text-white">
                        {getStatusLabel(currentOrder.status)}
                      </h2>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl">
                      <Wifi className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-orange-100 text-xs mb-1">Package</p>
                        <p className="text-white font-semibold">
                          {currentOrder.packageName}
                        </p>
                      </div>
                      <div>
                        <p className="text-orange-100 text-xs mb-1">Speed</p>
                        <p className="text-white font-semibold">
                          {currentOrder.speed}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Progress Stepper */}
                <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 mb-8">
                  <h3 className="text-xl font-bold text-slate-900 mb-8">
                    Installation Progress
                  </h3>

                  <div className="relative">
                    {/* Progress Line */}
                    <div className="absolute top-8 left-8 right-8 h-1 bg-slate-200 hidden md:block"></div>
                    <div
                      className="absolute top-8 left-8 h-1 bg-orange-500 transition-all duration-500 hidden md:block"
                      style={{
                        width: `${((getStepStatus(4) === "completed" ? 4 : getStepStatus(3) === "completed" ? 3 : getStepStatus(2) === "completed" ? 2 : 1) - 1) * 33.33}%`,
                      }}
                    ></div>

                    {/* Steps */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative z-10">
                      {steps.map((step) => {
                        const status = getStepStatus(step.id);
                        const Icon = step.icon;

                        return (
                          <div
                            key={step.id}
                            className="flex flex-col items-center"
                          >
                            <div
                              className={`w-16 h-16 rounded-full flex items-center justify-center mb-3 transition-all ${
                                status === "completed"
                                  ? "bg-orange-500 shadow-lg"
                                  : status === "current"
                                    ? "bg-orange-100 border-4 border-orange-500 animate-pulse"
                                    : "bg-slate-100 border-2 border-slate-200"
                              }`}
                            >
                              <Icon
                                className={`h-8 w-8 ${
                                  status === "completed"
                                    ? "text-white"
                                    : status === "current"
                                      ? "text-orange-500"
                                      : "text-slate-400"
                                }`}
                              />
                            </div>
                            <p
                              className={`text-center text-sm font-semibold ${
                                status !== "pending"
                                  ? "text-slate-900"
                                  : "text-slate-400"
                              }`}
                            >
                              {step.label}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Status-Specific Messages */}
                {currentOrder.status === "PENDING" && (
                  <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6">
                    <div className="flex items-start space-x-4">
                      <Clock className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-yellow-900 mb-2">
                          Waiting for Admin Review
                        </h4>
                        <p className="text-yellow-800 text-sm">
                          Your installation order is being processed. Our admin
                          team will assign a technician shortly.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {currentOrder.status === "ASSIGNED" &&
                  currentOrder.assignedTechName && (
                    <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
                      <div className="flex items-start space-x-4">
                        <User className="h-6 w-6 text-blue-600 flex-shrink-0 mt-1" />
                        <div className="flex-1">
                          <h4 className="font-bold text-blue-900 mb-2">
                            Technician On The Way!
                          </h4>
                          <p className="text-blue-800 text-sm mb-3">
                            Your technician{" "}
                            <span className="font-bold">
                              {currentOrder.assignedTechName}
                            </span>{" "}
                            has been assigned and will contact you soon.
                          </p>
                          <div className="bg-white rounded-lg p-3">
                            <p className="text-xs text-blue-700 mb-1">
                              Installation Address:
                            </p>
                            <p className="text-sm font-medium text-blue-900">
                              {currentOrder.address}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                {currentOrder.status === "INSTALLED" && (
                  <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6">
                    <div className="flex items-start space-x-4">
                      <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-bold text-green-900 mb-2">
                          Installation Complete! 🎉
                        </h4>
                        <p className="text-green-800 text-sm mb-3">
                          Your internet service has been successfully installed.
                          Check your bills tab to activate your service.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Order Details */}
                <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">
                    Order Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-slate-500 mb-1">Order ID</p>
                      <p className="font-mono font-semibold text-slate-900">
                        {currentOrder.id}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500 mb-1">Order Date</p>
                      <p className="font-semibold text-slate-900">
                        {formatDate(currentOrder.createdAt)}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500 mb-1">Monthly Fee</p>
                      <p className="font-semibold text-slate-900">
                        {formatCurrency(currentOrder.monthlyFee)}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500 mb-1">Installation Fee</p>
                      <p className="font-semibold text-slate-900">
                        {formatCurrency(currentOrder.installationFee)}
                      </p>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Bills Tab */}
        {activeTab === "bills" && (
          <div>
            {myBills.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center border-2 border-dashed border-slate-200">
                <CreditCard className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  No Bills Yet
                </h3>
                <p className="text-slate-500">
                  Your bills will appear here after installation is complete.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {myBills.map((bill) => (
                  <div
                    key={bill.id}
                    className="bg-white rounded-xl shadow-lg border-2 border-slate-200 overflow-hidden"
                  >
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">
                            {bill.package}
                          </h3>
                          <p className="text-sm text-slate-600">
                            {bill.period}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            bill.status === "PAID"
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800"
                          }`}
                        >
                          {bill.status === "PAID" ? "✓ Paid" : "Unpaid"}
                        </span>
                      </div>

                      <div className="bg-slate-50 rounded-lg p-4 mb-4">
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="text-slate-500 mb-1">Bill Amount</p>
                            <p className="font-semibold text-slate-900">
                              {formatCurrency(bill.amount)}
                            </p>
                          </div>
                          <div>
                            <p className="text-slate-500 mb-1">Admin Fee</p>
                            <p className="font-semibold text-slate-900">
                              {formatCurrency(bill.adminFee)}
                            </p>
                          </div>
                          <div>
                            <p className="text-slate-500 mb-1">Due Date</p>
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-3 w-3 text-red-500" />
                              <p className="font-semibold text-red-600">
                                {bill.dueDate}
                              </p>
                            </div>
                          </div>
                          <div>
                            <p className="text-slate-500 mb-1">Total</p>
                            <p className="text-lg font-bold text-orange-500">
                              {formatCurrency(bill.amount + bill.adminFee)}
                            </p>
                          </div>
                        </div>
                      </div>

                      {bill.status === "UNPAID" && (
                        <button
                          onClick={() => handlePayBill(bill.id)}
                          className="w-full py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl font-bold transition-all transform hover:scale-105 shadow-lg"
                        >
                          Bayar Sekarang
                        </button>
                      )}

                      {bill.status === "PAID" && (
                        <div className="bg-green-50 rounded-lg p-3 text-center">
                          <p className="text-sm font-semibold text-green-800">
                            ✓ Pembayaran berhasil diterima
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Support Tickets Tab */}
        {activeTab === "tickets" && (
          <div>
            {/* Report Issue Button */}
            <div className="mb-6">
              <button
                onClick={() => setShowReportModal(true)}
                className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-xl font-bold hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <AlertTriangle className="h-5 w-5" />
                <span>Lapor Gangguan Baru</span>
              </button>
            </div>

            {/* Tickets List */}
            {myTickets.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center border-2 border-dashed border-slate-200">
                <Wrench className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  Belum Ada Laporan
                </h3>
                <p className="text-slate-500 mb-4">
                  Anda belum melaporkan gangguan apapun.
                </p>
                <button
                  onClick={() => setShowReportModal(true)}
                  className="px-6 py-2 bg-rose-500 text-white rounded-lg font-semibold hover:bg-rose-600"
                >
                  Lapor Sekarang
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {myTickets.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                      <div className="flex items-center space-x-3 mb-2 sm:mb-0">
                        <AlertTriangle className="h-5 w-5 text-rose-500" />
                        <div>
                          <h3 className="font-bold text-slate-900">
                            {ticket.category}
                          </h3>
                          <p className="text-sm text-slate-500">
                            Ticket #{ticket.id}
                          </p>
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border-2 ${getTicketStatusColor(ticket.status)}`}
                      >
                        {getTicketStatusLabel(ticket.status)}
                      </span>
                    </div>

                    <p className="text-slate-700 mb-4">{ticket.description}</p>

                    <div className="flex flex-wrap gap-4 text-sm text-slate-600 mb-4">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(ticket.createdAt)}</span>
                      </div>
                      {ticket.assignedTechName && (
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>Teknisi: {ticket.assignedTechName}</span>
                        </div>
                      )}
                    </div>

                    {/* Status Timeline */}
                    <div className="bg-slate-50 rounded-lg p-4">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center space-x-2">
                          <div
                            className={`w-2 h-2 rounded-full ${ticket.createdAt ? "bg-rose-500" : "bg-slate-300"}`}
                          ></div>
                          <span
                            className={
                              ticket.createdAt
                                ? "text-slate-900 font-medium"
                                : "text-slate-400"
                            }
                          >
                            Laporan Diterima
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div
                            className={`w-2 h-2 rounded-full ${ticket.assignedAt ? "bg-amber-500" : "bg-slate-300"}`}
                          ></div>
                          <span
                            className={
                              ticket.assignedAt
                                ? "text-slate-900 font-medium"
                                : "text-slate-400"
                            }
                          >
                            Teknisi Ditugaskan
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div
                            className={`w-2 h-2 rounded-full ${ticket.startedAt ? "bg-blue-500" : "bg-slate-300"}`}
                          ></div>
                          <span
                            className={
                              ticket.startedAt
                                ? "text-slate-900 font-medium"
                                : "text-slate-400"
                            }
                          >
                            Perbaikan Dimulai
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div
                            className={`w-2 h-2 rounded-full ${ticket.resolvedAt ? "bg-green-500" : "bg-slate-300"}`}
                          ></div>
                          <span
                            className={
                              ticket.resolvedAt
                                ? "text-slate-900 font-medium"
                                : "text-slate-400"
                            }
                          >
                            Masalah Terselesaikan
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Report Issue Modal */}
      {showReportModal && (
        <ReportIssueModal
          onClose={() => setShowReportModal(false)}
          onSubmit={onReportIssue}
          currentUser={currentUser}
        />
      )}
    </div>
  );
};

export default CustomerDashboard;
