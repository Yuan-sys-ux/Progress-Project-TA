import React, { useState } from "react";
import {
  Wrench,
  MapPin,
  Clock,
  CheckCircle2,
  LogOut,
  Phone,
  Package,
  Navigation,
  AlertTriangle,
  Play,
} from "lucide-react";
import {
  formatCurrency,
  formatDate,
  getStatusColor,
  getTicketStatusColor,
  getTicketStatusLabel,
} from "../dataService";

const TechnicianDashboard = ({
  currentUser,
  orders,
  tickets,
  onCompleteJob,
  onStartRepair,
  onResolveTicket,
  onLogout,
  showToast,
}) => {
  const [activeTab, setActiveTab] = useState("installations"); // 'installations' | 'repairs'

  const myJobs = orders.filter((o) => o.assignedTechId === currentUser.id);
  const activeJobs = myJobs.filter((o) => o.status === "ASSIGNED");
  const completedJobs = myJobs.filter((o) => o.status === "INSTALLED");

  const myTickets = tickets.filter((t) => t.assignedTechId === currentUser.id);
  const activeTickets = myTickets.filter(
    (t) => t.status === "ASSIGNED" || t.status === "IN_PROGRESS",
  );
  const resolvedTickets = myTickets.filter((t) => t.status === "RESOLVED");

  const handleComplete = (orderId) => {
    onCompleteJob(orderId);
    showToast("Instalasi berhasil diselesaikan!", "success");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-500 to-amber-500 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
                <Wrench className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Tech Portal</h1>
                <p className="text-xs text-orange-100">Field Operations</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-white">
                  {currentUser.name}
                </p>
                <p className="text-xs text-orange-100">Technician</p>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-lg transition-colors"
              >
                <LogOut className="h-4 w-4 text-white" />
                <span className="text-sm font-medium text-white">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Tab Navigation */}
        <div className="bg-white rounded-xl shadow-md mb-6 overflow-hidden">
          <div className="flex border-b border-slate-200">
            <button
              onClick={() => setActiveTab("installations")}
              className={`flex-1 px-6 py-4 font-semibold transition-all duration-200 border-b-4 ${
                activeTab === "installations"
                  ? "border-orange-500 text-orange-500 bg-orange-50"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <Package className="h-5 w-5" />
                <span>Installation Jobs</span>
                {activeJobs.length > 0 && (
                  <span className="px-2 py-0.5 bg-orange-500 text-white rounded-full text-xs font-bold">
                    {activeJobs.length}
                  </span>
                )}
              </div>
            </button>
            <button
              onClick={() => setActiveTab("repairs")}
              className={`flex-1 px-6 py-4 font-semibold transition-all duration-200 border-b-4 ${
                activeTab === "repairs"
                  ? "border-rose-500 text-rose-500 bg-rose-50"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <AlertTriangle className="h-5 w-5" />
                <span>Repair Jobs</span>
                {activeTickets.length > 0 && (
                  <span className="px-2 py-0.5 bg-rose-500 text-white rounded-full text-xs font-bold">
                    {activeTickets.length}
                  </span>
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Installation Jobs Tab */}
        {activeTab === "installations" && (
          <div>
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
                <p className="text-2xl font-bold text-slate-900">
                  {myJobs.length}
                </p>
                <p className="text-xs text-slate-600 font-medium">Total Jobs</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 border-2 border-blue-200">
                <p className="text-2xl font-bold text-blue-900">
                  {activeJobs.length}
                </p>
                <p className="text-xs text-blue-700 font-medium">Active Jobs</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200 col-span-2 md:col-span-1">
                <p className="text-2xl font-bold text-green-900">
                  {completedJobs.length}
                </p>
                <p className="text-xs text-green-700 font-medium">Completed</p>
              </div>
            </div>

            {/* Active Jobs Section */}
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                🚀 Active Jobs
              </h2>
              {activeJobs.length === 0 ? (
                <div className="bg-white rounded-xl p-8 text-center border-2 border-dashed border-slate-200">
                  <Package className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 font-medium">
                    No active jobs at the moment
                  </p>
                  <p className="text-sm text-slate-400 mt-1">
                    New assignments will appear here
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {activeJobs.map((job) => (
                    <div
                      key={job.id}
                      className="bg-white rounded-xl shadow-lg border-2 border-blue-200 overflow-hidden"
                    >
                      {/* Job Header */}
                      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
                              <Wrench className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <p className="font-mono font-bold text-white">
                                {job.id}
                              </p>
                              <p className="text-xs text-blue-100">
                                Assigned: {formatDate(job.assignedAt)}
                              </p>
                            </div>
                          </div>
                          <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold text-white">
                            IN PROGRESS
                          </span>
                        </div>
                      </div>

                      {/* Job Details */}
                      <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div>
                            <p className="text-xs text-slate-500 uppercase font-semibold mb-1">
                              Customer
                            </p>
                            <p className="font-bold text-slate-900">
                              {job.customerName}
                            </p>
                            <div className="flex items-center space-x-2 mt-1">
                              <Phone className="h-3 w-3 text-slate-400" />
                              <a
                                href={`tel:${job.customerPhone}`}
                                className="text-sm text-blue-600 hover:text-blue-700"
                              >
                                {job.customerPhone}
                              </a>
                            </div>
                          </div>

                          <div>
                            <p className="text-xs text-slate-500 uppercase font-semibold mb-1">
                              Package
                            </p>
                            <p className="font-bold text-slate-900">
                              {job.packageName}
                            </p>
                            <p className="text-sm text-slate-600">
                              {job.speed}
                            </p>
                          </div>
                        </div>

                        <div className="bg-slate-50 rounded-lg p-4 mb-4">
                          <div className="flex items-start space-x-3">
                            <MapPin className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                              <p className="text-xs text-slate-500 uppercase font-semibold mb-1">
                                Installation Address
                              </p>
                              <p className="text-slate-900 font-medium">
                                {job.address}
                              </p>
                            </div>
                            <a
                              href={`https://maps.google.com/?q=${encodeURIComponent(job.address)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center space-x-1 px-3 py-1 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg text-xs font-semibold transition-colors"
                            >
                              <Navigation className="h-3 w-3" />
                              <span>Navigate</span>
                            </a>
                          </div>
                        </div>

                        <button
                          onClick={() => handleComplete(job.id)}
                          className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-xl font-bold transition-all transform hover:scale-105 shadow-lg"
                        >
                          <div className="flex items-center justify-center space-x-2">
                            <CheckCircle2 className="h-5 w-5" />
                            <span>Selesaikan Instalasi</span>
                          </div>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Completed Jobs Section */}
            {completedJobs.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">
                  ✅ Completed Jobs
                </h2>
                <div className="space-y-3">
                  {completedJobs.map((job) => (
                    <div
                      key={job.id}
                      className="bg-white rounded-lg p-4 border border-slate-200"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-mono text-sm font-semibold text-slate-900">
                            {job.id}
                          </p>
                          <p className="text-sm text-slate-600">
                            {job.customerName} • {job.packageName}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                            ✓ Completed
                          </span>
                          <p className="text-xs text-slate-500 mt-1">
                            {formatDate(job.installedAt)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Repair Jobs Tab */}
        {activeTab === "repairs" && (
          <div>
            {/* Repair Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-white rounded-xl p-4 border-2 border-slate-200">
                <p className="text-2xl font-bold text-slate-900">
                  {myTickets.length}
                </p>
                <p className="text-xs text-slate-600 font-medium">
                  Total Repairs
                </p>
              </div>
              <div className="bg-gradient-to-br from-rose-50 to-red-50 rounded-xl p-4 border-2 border-rose-200">
                <p className="text-2xl font-bold text-rose-900">
                  {activeTickets.length}
                </p>
                <p className="text-xs text-rose-700 font-medium">
                  Active Repairs
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200 col-span-2 md:col-span-1">
                <p className="text-2xl font-bold text-green-900">
                  {resolvedTickets.length}
                </p>
                <p className="text-xs text-green-700 font-medium">Resolved</p>
              </div>
            </div>

            {/* Active Repair Tickets */}
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-900 mb-4">
                🔧 Active Repairs
              </h2>
              {activeTickets.length === 0 ? (
                <div className="bg-white rounded-xl p-8 text-center border-2 border-dashed border-slate-200">
                  <Wrench className="h-12 w-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 font-medium">
                    No active repair jobs
                  </p>
                  <p className="text-sm text-slate-400 mt-1">
                    New repair assignments will appear here
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {activeTickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="bg-white rounded-xl shadow-lg border-2 border-rose-200 overflow-hidden"
                    >
                      {/* Ticket Header */}
                      <div className="bg-gradient-to-r from-rose-500 to-pink-500 px-6 py-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
                              <AlertTriangle className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <p className="font-semibold text-white">
                                {ticket.category}
                              </p>
                              <p className="text-xs text-rose-100">
                                Ticket #{ticket.id}
                              </p>
                            </div>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${getTicketStatusColor(ticket.status)}`}
                          >
                            {getTicketStatusLabel(ticket.status)}
                          </span>
                        </div>
                      </div>

                      {/* Ticket Body */}
                      <div className="p-6">
                        <div className="mb-4">
                          <h3 className="text-sm font-semibold text-slate-700 mb-1">
                            Customer
                          </h3>
                          <p className="text-slate-900 font-semibold">
                            {ticket.customerName}
                          </p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-slate-600">
                            <a
                              href={`tel:${ticket.customerPhone}`}
                              className="flex items-center space-x-1 text-blue-600 hover:text-blue-700"
                            >
                              <Phone className="h-4 w-4" />
                              <span>{ticket.customerPhone}</span>
                            </a>
                          </div>
                        </div>

                        <div className="mb-4">
                          <h3 className="text-sm font-semibold text-slate-700 mb-1">
                            Issue Description
                          </h3>
                          <p className="text-slate-700">{ticket.description}</p>
                        </div>

                        <div className="mb-4">
                          <h3 className="text-sm font-semibold text-slate-700 mb-1">
                            Location
                          </h3>
                          <div className="flex items-start space-x-2 text-slate-700">
                            <MapPin className="h-5 w-5 text-rose-500 flex-shrink-0 mt-0.5" />
                            <p className="flex-1">{ticket.address}</p>
                          </div>
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ticket.address)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center space-x-1 mt-2 text-sm text-blue-600 hover:text-blue-700 font-medium"
                          >
                            <Navigation className="h-4 w-4" />
                            <span>Open in Google Maps</span>
                          </a>
                        </div>

                        <div className="flex space-x-2">
                          {ticket.status === "ASSIGNED" && (
                            <button
                              onClick={() => {
                                onStartRepair(ticket.id);
                                showToast("Perbaikan dimulai!", "info");
                              }}
                              className="flex-1 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-bold transition-all"
                            >
                              <div className="flex items-center justify-center space-x-2">
                                <Play className="h-5 w-5" />
                                <span>Mulai Perbaikan</span>
                              </div>
                            </button>
                          )}
                          {ticket.status === "IN_PROGRESS" && (
                            <button
                              onClick={() => {
                                onResolveTicket(ticket.id);
                              }}
                              className="flex-1 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-xl font-bold transition-all transform hover:scale-105 shadow-lg"
                            >
                              <div className="flex items-center justify-center space-x-2">
                                <CheckCircle2 className="h-5 w-5" />
                                <span>Selesaikan Masalah</span>
                              </div>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Resolved Tickets */}
            {resolvedTickets.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">
                  ✅ Resolved Tickets
                </h2>
                <div className="space-y-3">
                  {resolvedTickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="bg-white rounded-lg p-4 border border-slate-200"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-mono text-sm font-semibold text-slate-900">
                            {ticket.id}
                          </p>
                          <p className="text-sm text-slate-600">
                            {ticket.customerName} • {ticket.category}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
                            ✓ Resolved
                          </span>
                          <p className="text-xs text-slate-500 mt-1">
                            {formatDate(ticket.resolvedAt)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TechnicianDashboard;
