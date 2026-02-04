import React, { useState } from "react";
import {
  Package,
  Users,
  TrendingUp,
  CheckCircle2,
  Clock,
  User,
  LogOut,
  FileText,
  Settings,
  ChevronDown,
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

const AdminDashboard = ({
  currentUser,
  orders,
  users,
  tickets,
  onAssignTech,
  onAssignTicket,
  onLogout,
  showToast,
}) => {
  const [activeTab, setActiveTab] = useState("orders"); // 'orders' | 'tickets'
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedTechId, setSelectedTechId] = useState("");
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [selectedTicketTechId, setSelectedTicketTechId] = useState("");

  const technicians = users.filter((u) => u.role === "TECHNICIAN");
  const stats = {
    totalOrders: orders.length,
    pending: orders.filter((o) => o.status === "PENDING").length,
    assigned: orders.filter((o) => o.status === "ASSIGNED").length,
    installed: orders.filter((o) => o.status === "INSTALLED").length,
  };

  const ticketStats = {
    totalTickets: tickets.length,
    open: tickets.filter((t) => t.status === "OPEN").length,
    assigned: tickets.filter((t) => t.status === "ASSIGNED").length,
    inProgress: tickets.filter((t) => t.status === "IN_PROGRESS").length,
    resolved: tickets.filter((t) => t.status === "RESOLVED").length,
  };

  const handleAssign = () => {
    if (selectedOrder && selectedTechId) {
      const tech = technicians.find((t) => t.id === parseInt(selectedTechId));
      onAssignTech(selectedOrder.id, parseInt(selectedTechId), tech.name);
      showToast(`Teknisi ${tech.name} berhasil ditugaskan!`, "success");
      setSelectedOrder(null);
      setSelectedTechId("");
    }
  };

  const handleAssignTicket = () => {
    if (selectedTicket && selectedTicketTechId) {
      const tech = technicians.find(
        (t) => t.id === parseInt(selectedTicketTechId),
      );
      onAssignTicket(selectedTicket.id, parseInt(selectedTicketTechId));
      setSelectedTicket(null);
      setSelectedTicketTechId("");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-2 rounded-lg">
                <Package className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">
                  FazNet Admin
                </h1>
                <p className="text-xs text-slate-500">Management Dashboard</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-semibold text-slate-900">
                  {currentUser.name}
                </p>
                <p className="text-xs text-slate-500">Administrator</p>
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="bg-white rounded-xl shadow-md mb-6 overflow-hidden">
          <div className="flex border-b border-slate-200">
            <button
              onClick={() => setActiveTab("orders")}
              className={`flex-1 px-6 py-4 font-semibold transition-all duration-200 border-b-4 ${
                activeTab === "orders"
                  ? "border-orange-500 text-orange-500 bg-orange-50"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <Package className="h-5 w-5" />
                <span>Installation Orders</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab("tickets")}
              className={`flex-1 px-6 py-4 font-semibold transition-all duration-200 border-b-4 ${
                activeTab === "tickets"
                  ? "border-rose-500 text-rose-500 bg-rose-50"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <AlertTriangle className="h-5 w-5" />
                <span>Support Center</span>
                {ticketStats.open > 0 && (
                  <span className="px-2 py-0.5 bg-rose-500 text-white rounded-full text-xs font-bold">
                    {ticketStats.open}
                  </span>
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div>
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-xl p-6 border-2 border-slate-200">
                <div className="flex items-center justify-between mb-2">
                  <FileText className="h-8 w-8 text-slate-400" />
                  <span className="text-2xl font-bold text-slate-900">
                    {stats.totalOrders}
                  </span>
                </div>
                <p className="text-sm text-slate-600 font-medium">
                  Total Orders
                </p>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-amber-50 rounded-xl p-6 border-2 border-yellow-200">
                <div className="flex items-center justify-between mb-2">
                  <Clock className="h-8 w-8 text-yellow-600" />
                  <span className="text-2xl font-bold text-yellow-900">
                    {stats.pending}
                  </span>
                </div>
                <p className="text-sm text-yellow-800 font-medium">
                  Pending Review
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <Users className="h-8 w-8 text-blue-600" />
                  <span className="text-2xl font-bold text-blue-900">
                    {stats.assigned}
                  </span>
                </div>
                <p className="text-sm text-blue-800 font-medium">
                  Tech Assigned
                </p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
                <div className="flex items-center justify-between mb-2">
                  <CheckCircle2 className="h-8 w-8 text-green-600" />
                  <span className="text-2xl font-bold text-green-900">
                    {stats.installed}
                  </span>
                </div>
                <p className="text-sm text-green-800 font-medium">Installed</p>
              </div>
            </div>

            {/* Orders Table */}
            <div className="bg-white rounded-xl shadow-lg border border-slate-200">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="text-xl font-bold text-slate-900">
                  Incoming Orders
                </h2>
                <p className="text-sm text-slate-500">
                  Manage and assign technicians to installation orders
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                        Order ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                        Package
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                        Technician
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {orders.length === 0 ? (
                      <tr>
                        <td
                          colSpan="6"
                          className="px-6 py-8 text-center text-slate-500"
                        >
                          No orders yet. Waiting for new registrations...
                        </td>
                      </tr>
                    ) : (
                      orders.map((order) => (
                        <tr
                          key={order.id}
                          className="hover:bg-slate-50 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <span className="font-mono text-sm font-semibold text-slate-900">
                              {order.id}
                            </span>
                            <p className="text-xs text-slate-500">
                              {formatDate(order.createdAt)}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <div className="font-medium text-slate-900">
                              {order.customerName}
                            </div>
                            <div className="text-sm text-slate-500">
                              {order.customerPhone}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="font-medium text-slate-900">
                              {order.packageName}
                            </div>
                            <div className="text-sm text-slate-500">
                              {order.speed}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(order.status)}`}
                            >
                              {getStatusLabel(order.status)}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            {order.assignedTechName ? (
                              <div className="flex items-center space-x-2">
                                <User className="h-4 w-4 text-blue-600" />
                                <span className="text-sm font-medium text-slate-900">
                                  {order.assignedTechName}
                                </span>
                              </div>
                            ) : (
                              <span className="text-sm text-slate-400">
                                Not assigned
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            {order.status === "PENDING" && (
                              <button
                                onClick={() => {
                                  setSelectedOrder(order);
                                  setSelectedTechId("");
                                }}
                                className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-semibold transition-colors"
                              >
                                Assign Tech
                              </button>
                            )}
                            {order.status === "ASSIGNED" && (
                              <span className="text-sm text-blue-600 font-medium">
                                In Progress
                              </span>
                            )}
                            {order.status === "INSTALLED" && (
                              <span className="text-sm text-green-600 font-medium">
                                ✓ Completed
                              </span>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Assign Technician Modal */}
        {selectedOrder && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-fade-in">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Assign Technician
              </h3>

              <div className="bg-slate-50 rounded-lg p-4 mb-4">
                <p className="text-sm text-slate-600 mb-1">Order ID</p>
                <p className="font-mono font-semibold text-slate-900">
                  {selectedOrder.id}
                </p>
                <p className="text-sm text-slate-600 mt-2 mb-1">Customer</p>
                <p className="font-semibold text-slate-900">
                  {selectedOrder.customerName}
                </p>
                <p className="text-sm text-slate-500">
                  {selectedOrder.address}
                </p>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Select Technician
                </label>
                <div className="relative">
                  <select
                    value={selectedTechId}
                    onChange={(e) => setSelectedTechId(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-orange-500 focus:ring-2 focus:ring-orange-500 focus:ring-opacity-20 transition-all appearance-none"
                  >
                    <option value="">-- Choose Technician --</option>
                    {technicians.map((tech) => (
                      <option key={tech.id} value={tech.id}>
                        {tech.name} - {tech.phone}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => {
                    setSelectedOrder(null);
                    setSelectedTechId("");
                  }}
                  className="flex-1 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAssign}
                  disabled={!selectedTechId}
                  className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all ${
                    selectedTechId
                      ? "bg-orange-500 hover:bg-orange-600 text-white"
                      : "bg-slate-200 text-slate-400 cursor-not-allowed"
                  }`}
                >
                  Assign
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Support Tickets Tab */}
        {activeTab === "tickets" && (
          <div>
            {/* Ticket Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-gradient-to-br from-rose-50 to-red-50 rounded-xl p-6 border-2 border-rose-200">
                <div className="flex items-center justify-between mb-2">
                  <AlertTriangle className="h-8 w-8 text-rose-600" />
                  <span className="text-2xl font-bold text-rose-900">
                    {ticketStats.open}
                  </span>
                </div>
                <p className="text-sm text-rose-800 font-medium">
                  Open Tickets
                </p>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 border-2 border-amber-200">
                <div className="flex items-center justify-between mb-2">
                  <Users className="h-8 w-8 text-amber-600" />
                  <span className="text-2xl font-bold text-amber-900">
                    {ticketStats.assigned}
                  </span>
                </div>
                <p className="text-sm text-amber-800 font-medium">Assigned</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <Wrench className="h-8 w-8 text-blue-600" />
                  <span className="text-2xl font-bold text-blue-900">
                    {ticketStats.inProgress}
                  </span>
                </div>
                <p className="text-sm text-blue-800 font-medium">In Progress</p>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-200">
                <div className="flex items-center justify-between mb-2">
                  <CheckCircle2 className="h-8 w-8 text-green-600" />
                  <span className="text-2xl font-bold text-green-900">
                    {ticketStats.resolved}
                  </span>
                </div>
                <p className="text-sm text-green-800 font-medium">Resolved</p>
              </div>
            </div>

            {/* Tickets Table */}
            <div className="bg-white rounded-xl shadow-lg border border-slate-200">
              <div className="px-6 py-4 border-b border-slate-200">
                <h2 className="text-xl font-bold text-slate-900">
                  Support Tickets
                </h2>
                <p className="text-sm text-slate-500">
                  Manage customer issue reports
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                        Ticket ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {tickets.map((ticket) => (
                      <tr
                        key={ticket.id}
                        className="hover:bg-slate-50 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <div className="text-sm font-mono font-semibold text-slate-900">
                            {ticket.id}
                          </div>
                          <div className="text-xs text-slate-500">
                            {formatDate(ticket.createdAt)}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-semibold text-slate-900">
                            {ticket.customerName}
                          </div>
                          <div className="text-xs text-slate-500">
                            {ticket.customerPhone}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-2">
                            <AlertTriangle className="h-4 w-4 text-rose-500" />
                            <span className="text-sm font-medium text-slate-900">
                              {ticket.category}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-slate-700 max-w-xs truncate">
                            {ticket.description}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border-2 ${getTicketStatusColor(ticket.status)}`}
                          >
                            {getTicketStatusLabel(ticket.status)}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {ticket.status === "OPEN" && (
                            <button
                              onClick={() => setSelectedTicket(ticket)}
                              className="px-3 py-1.5 bg-rose-500 hover:bg-rose-600 text-white rounded-lg text-sm font-semibold transition-colors"
                            >
                              Assign Tech
                            </button>
                          )}
                          {ticket.status !== "OPEN" &&
                            ticket.assignedTechName && (
                              <div className="text-xs text-slate-600">
                                <User className="h-3 w-3 inline mr-1" />
                                {ticket.assignedTechName}
                              </div>
                            )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Ticket Assignment Modal */}
        {selectedTicket && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
              <div className="bg-gradient-to-r from-rose-500 to-pink-500 text-white p-6 rounded-t-2xl">
                <h3 className="text-xl font-bold">Assign Technician</h3>
                <p className="text-rose-100 text-sm">
                  Assign a technician to repair this issue
                </p>
              </div>

              <div className="p-6">
                <div className="bg-slate-50 rounded-lg p-4 mb-4">
                  <p className="text-sm text-slate-600 mb-1">Ticket ID</p>
                  <p className="font-mono font-semibold text-slate-900">
                    {selectedTicket.id}
                  </p>
                  <p className="text-sm text-slate-600 mt-2 mb-1">Customer</p>
                  <p className="font-semibold text-slate-900">
                    {selectedTicket.customerName}
                  </p>
                  <p className="text-sm text-slate-500">
                    {selectedTicket.address}
                  </p>
                  <p className="text-sm text-slate-600 mt-2 mb-1">Issue</p>
                  <p className="text-sm text-slate-700">
                    {selectedTicket.description}
                  </p>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Select Technician
                  </label>
                  <div className="relative">
                    <select
                      value={selectedTicketTechId}
                      onChange={(e) => setSelectedTicketTechId(e.target.value)}
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-rose-500 focus:ring-2 focus:ring-rose-500 focus:ring-opacity-20 transition-all appearance-none"
                    >
                      <option value="">-- Choose Technician --</option>
                      {technicians.map((tech) => (
                        <option key={tech.id} value={tech.id}>
                          {tech.name} - {tech.phone}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none" />
                  </div>
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      setSelectedTicket(null);
                      setSelectedTicketTechId("");
                    }}
                    className="flex-1 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAssignTicket}
                    disabled={!selectedTicketTechId}
                    className={`flex-1 px-4 py-3 rounded-lg font-semibold transition-all ${
                      selectedTicketTechId
                        ? "bg-rose-500 hover:bg-rose-600 text-white"
                        : "bg-slate-200 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    Assign
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
