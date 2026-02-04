import React, { useState, useEffect } from "react";
import LandingPage from "./LandingPage";
import AdminDashboard from "./components/AdminDashboard";
import TechnicianDashboard from "./components/TechnicianDashboard";
import CustomerDashboard from "./components/CustomerDashboard";
import Toast from "./components/Toast";
import {
  initialUsers,
  initialOrders,
  initialBills,
  initialTickets,
  packages,
  generateOrderId,
  generateCustomerId,
  generateBillId,
  generateTicketId,
} from "./dataService";

const App = () => {
  // Global State - Simulated Database
  const [currentUser, setCurrentUser] = useState(null); // Logged in user
  const [users, setUsers] = useState(initialUsers);
  const [orders, setOrders] = useState(initialOrders);
  const [bills, setBills] = useState(initialBills);
  const [tickets, setTickets] = useState(initialTickets);

  // UI State
  const [toast, setToast] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(null);

  // Show toast notification
  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // ============ AUTH FUNCTIONS ============
  const handleLogin = (username, password) => {
    const user = users.find(
      (u) => u.username === username && u.password === password,
    );
    if (user) {
      setCurrentUser(user);
      showToast(`Welcome back, ${user.name}!`, "success");
      return true;
    } else {
      showToast("Invalid credentials", "error");
      return false;
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedPackage(null);
    showToast("Logged out successfully", "info");
  };

  // ============ CUSTOMER FUNCTIONS ============
  const handleRegister = (formData, packageData) => {
    // Create new user
    const newUserId = users.length + 1;
    const newCustomerId = generateCustomerId();

    const newUser = {
      id: newUserId,
      username: formData.email,
      password: "customer123", // Default password
      role: "CUSTOMER",
      name: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      customerId: newCustomerId,
    };

    // Create new order
    const newOrder = {
      id: generateOrderId(),
      customerId: newUserId,
      customerName: formData.fullName,
      customerEmail: formData.email,
      customerPhone: formData.phone,
      address: formData.address,
      packageId: packageData.id,
      packageName: packageData.name,
      speed: packageData.speed,
      monthlyFee: packageData.price,
      installationFee: packageData.installationFee,
      status: "PENDING",
      assignedTechId: null,
      assignedTechName: null,
      createdAt: new Date(),
      assignedAt: null,
      installedAt: null,
    };

    setUsers([...users, newUser]);
    setOrders([...orders, newOrder]);
    setCurrentUser(newUser); // Auto-login after registration

    showToast(
      "Registration successful! Your order is being processed.",
      "success",
    );
  };

  // ============ ADMIN FUNCTIONS ============
  const handleAssignTech = (orderId, techId, techName) => {
    setOrders(
      orders.map((order) => {
        if (order.id === orderId) {
          return {
            ...order,
            status: "ASSIGNED",
            assignedTechId: techId,
            assignedTechName: techName,
            assignedAt: new Date(),
          };
        }
        return order;
      }),
    );
  };

  // ============ TECHNICIAN FUNCTIONS ============
  const handleCompleteJob = (orderId) => {
    // Update order status
    const updatedOrders = orders.map((order) => {
      if (order.id === orderId) {
        return {
          ...order,
          status: "INSTALLED",
          installedAt: new Date(),
        };
      }
      return order;
    });

    setOrders(updatedOrders);

    // Generate bill for this order
    const order = updatedOrders.find((o) => o.id === orderId);
    if (order) {
      const newBill = {
        id: generateBillId(),
        customerId: order.customerId,
        orderId: order.id,
        customerName: order.customerName,
        customerId:
          users.find((u) => u.id === order.customerId)?.customerId || "N/A",
        package: `${order.packageName} ${order.speed}`,
        period: new Intl.DateTimeFormat("id-ID", {
          month: "long",
          year: "numeric",
        }).format(new Date()),
        dueDate: new Date(
          Date.now() + 16 * 24 * 60 * 60 * 1000,
        ).toLocaleDateString("id-ID", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
        amount: order.monthlyFee,
        adminFee: 2500,
        status: "UNPAID",
        createdAt: new Date(),
      };

      setBills([...bills, newBill]);
    }
  };

  // ============ BILLING FUNCTIONS ============
  const handlePayBill = (billId) => {
    setBills(
      bills.map((bill) => {
        if (bill.id === billId) {
          return { ...bill, status: "PAID" };
        }
        return bill;
      }),
    );

    // Update order to ACTIVE if this is first payment
    const bill = bills.find((b) => b.id === billId);
    if (bill) {
      setOrders(
        orders.map((order) => {
          if (order.id === bill.orderId && order.status === "INSTALLED") {
            return { ...order, status: "ACTIVE" };
          }
          return order;
        }),
      );
    }
  };

  // ============ TICKET FUNCTIONS ============
  const handleReportIssue = (ticketData) => {
    const newTicket = {
      id: generateTicketId(),
      customerId: currentUser.id,
      customerName: currentUser.name,
      customerPhone: currentUser.phone,
      address: ticketData.address,
      category: ticketData.category,
      description: ticketData.description,
      photo: ticketData.photo || "no-photo.jpg",
      status: "OPEN",
      assignedTechId: null,
      assignedTechName: null,
      createdAt: new Date(),
      assignedAt: null,
      startedAt: null,
      resolvedAt: null,
    };

    setTickets([...tickets, newTicket]);
    showToast("Laporan gangguan berhasil dikirim!", "success");
  };

  const handleAssignTicket = (ticketId, techId) => {
    const tech = users.find((u) => u.id === techId && u.role === "TECHNICIAN");
    if (tech) {
      setTickets(
        tickets.map((ticket) => {
          if (ticket.id === ticketId) {
            return {
              ...ticket,
              status: "ASSIGNED",
              assignedTechId: techId,
              assignedTechName: tech.name,
              assignedAt: new Date(),
            };
          }
          return ticket;
        }),
      );
      showToast(`Tiket berhasil ditugaskan ke ${tech.name}`, "success");
    }
  };

  const handleStartRepair = (ticketId) => {
    setTickets(
      tickets.map((ticket) => {
        if (ticket.id === ticketId) {
          return {
            ...ticket,
            status: "IN_PROGRESS",
            startedAt: new Date(),
          };
        }
        return ticket;
      }),
    );
    showToast("Perbaikan dimulai!", "info");
  };

  const handleResolveTicket = (ticketId) => {
    setTickets(
      tickets.map((ticket) => {
        if (ticket.id === ticketId) {
          return {
            ...ticket,
            status: "RESOLVED",
            resolvedAt: new Date(),
          };
        }
        return ticket;
      }),
    );
    showToast("Masalah berhasil diselesaikan!", "success");
  };

  // ============ LANDING PAGE FUNCTIONS ============
  const handleSelectPackage = (pkg) => {
    setSelectedPackage(pkg);
    // Note: We'll handle registration through landing page modal
  };

  // ============ RENDER LOGIC ============

  // If user is logged in, show role-based dashboard
  if (currentUser) {
    if (currentUser.role === "ADMIN") {
      return (
        <>
          <AdminDashboard
            currentUser={currentUser}
            orders={orders}
            users={users}
            tickets={tickets}
            onAssignTech={handleAssignTech}
            onAssignTicket={handleAssignTicket}
            onLogout={handleLogout}
            showToast={showToast}
          />
          {toast && (
            <Toast
              message={toast.message}
              type={toast.type}
              onClose={() => setToast(null)}
            />
          )}
        </>
      );
    }

    if (currentUser.role === "TECHNICIAN") {
      return (
        <>
          <TechnicianDashboard
            currentUser={currentUser}
            orders={orders}
            tickets={tickets}
            onCompleteJob={handleCompleteJob}
            onStartRepair={handleStartRepair}
            onResolveTicket={handleResolveTicket}
            onLogout={handleLogout}
            showToast={showToast}
          />
          {toast && (
            <Toast
              message={toast.message}
              type={toast.type}
              onClose={() => setToast(null)}
            />
          )}
        </>
      );
    }

    if (currentUser.role === "CUSTOMER") {
      return (
        <>
          <CustomerDashboard
            currentUser={currentUser}
            orders={orders}
            bills={bills}
            tickets={tickets}
            onPayBill={handlePayBill}
            onReportIssue={handleReportIssue}
            onLogout={handleLogout}
            showToast={showToast}
          />
          {toast && (
            <Toast
              message={toast.message}
              type={toast.type}
              onClose={() => setToast(null)}
            />
          )}
        </>
      );
    }
  }

  // Default: Show landing page for guests
  return (
    <>
      <LandingPage
        packages={packages}
        onSelectPackage={handleSelectPackage}
        onRegister={handleRegister}
        onLogin={handleLogin}
        selectedPackage={selectedPackage}
        showToast={showToast}
      />
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
};

export default App;
