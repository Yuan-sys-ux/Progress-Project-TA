// Mock Data Service - Simulates a backend database
// Initial Data Structure
export const initialUsers = [
  {
    id: 1,
    username: "admin",
    password: "admin123",
    role: "ADMIN",
    name: "Admin FazNet",
    email: "admin@faznet.com",
  },
  {
    id: 2,
    username: "tech1",
    password: "tech123",
    role: "TECHNICIAN",
    name: "Budi Santoso",
    email: "budi@faznet.com",
    phone: "081234567890",
  },
  {
    id: 3,
    username: "tech2",
    password: "tech123",
    role: "TECHNICIAN",
    name: "Agus Setiawan",
    email: "agus@faznet.com",
    phone: "081234567891",
  },
  {
    id: 4,
    username: "customer1",
    password: "cust123",
    role: "CUSTOMER",
    name: "Pelanggan Terhormat",
    email: "surya@gmail.com",
    phone: "081234567892",
    customerId: "FAZ-88291",
  },
];

export const initialOrders = [
  {
    id: "ORD-001",
    customerId: 4,
    customerName: "Pelanggan Terhormat",
    customerEmail: "surya@gmail.com",
    customerPhone: "081234567892",
    address: "Jl. Sudirman No. 123, Jakarta Pusat",
    packageId: "family",
    packageName: "FazNet Family",
    speed: "50 Mbps",
    monthlyFee: 450000,
    installationFee: 150000,
    status: "INSTALLED", // PENDING, ASSIGNED, INSTALLED, ACTIVE
    assignedTechId: 2,
    assignedTechName: "Budi Santoso",
    createdAt: new Date("2026-02-01T10:00:00"),
    assignedAt: new Date("2026-02-01T14:00:00"),
    installedAt: new Date("2026-02-02T10:00:00"),
  },
];

export const initialBills = [
  {
    id: "BILL-001",
    customerId: 4,
    orderId: "ORD-001",
    customerName: "Pelanggan Terhormat",
    customerId: "FAZ-88291",
    package: "FazNet Family 50Mbps",
    period: "Februari 2026",
    dueDate: "20 Feb 2026",
    amount: 450000,
    adminFee: 2500,
    status: "UNPAID", // UNPAID, PAID
    createdAt: new Date("2026-02-01T00:00:00"),
  },
];

// Trouble Tickets - Support System
export const initialTickets = [
  {
    id: "TKT-001",
    customerId: 4,
    customerName: "Pelanggan Terhormat",
    customerPhone: "081234567892",
    address: "Jl. Sudirman No. 123, Jakarta Pusat",
    category: "No Internet",
    description:
      "Internet mati sejak pagi, sudah restart modem tetap tidak bisa.",
    photo: "mock-photo-001.jpg", // Mock upload
    status: "OPEN", // OPEN, ASSIGNED, IN_PROGRESS, RESOLVED
    assignedTechId: null,
    assignedTechName: null,
    createdAt: new Date("2026-02-03T08:30:00"),
    assignedAt: null,
    startedAt: null,
    resolvedAt: null,
  },
];

// Package definitions
export const packages = [
  {
    id: "starter",
    name: "FazNet Starter",
    speed: "20 Mbps",
    price: 250000,
    installationFee: 150000,
    features: [
      "Kecepatan hingga 20 Mbps",
      "Unlimited Quota",
      "Free Instalasi Modem",
      "Support 24/7",
    ],
    recommended: false,
  },
  {
    id: "family",
    name: "FazNet Family",
    speed: "50 Mbps",
    price: 450000,
    installationFee: 150000,
    features: [
      "Kecepatan hingga 50 Mbps",
      "Unlimited Quota",
      "Free Instalasi + Modem Premium",
      "Support 24/7 Priority",
      "Gratis 1 Bulan Pertama",
    ],
    recommended: true,
  },
  {
    id: "gamer",
    name: "FazNet Gamer",
    speed: "100 Mbps",
    price: 650000,
    installationFee: 150000,
    features: [
      "Kecepatan hingga 100 Mbps",
      "Unlimited Quota",
      "Gaming Router + Modem",
      "Dedicated Support 24/7",
      "Anti-Lag Technology",
      "Gratis 1 Bulan Pertama",
    ],
    recommended: false,
  },
];

// Helper Functions
export const generateOrderId = () => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `ORD-${timestamp}-${random}`;
};

export const generateCustomerId = () => {
  const random = Math.floor(Math.random() * 90000) + 10000;
  return `FAZ-${random}`;
};

export const generateBillId = () => {
  const timestamp = Date.now();
  return `BILL-${timestamp}`;
};

export const generateTicketId = () => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `TKT-${timestamp}-${random}`;
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (date) => {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(date));
};

export const getStatusColor = (status) => {
  const colors = {
    PENDING: "bg-yellow-100 text-yellow-800 border-yellow-300",
    ASSIGNED: "bg-blue-100 text-blue-800 border-blue-300",
    INSTALLED: "bg-green-100 text-green-800 border-green-300",
    ACTIVE: "bg-emerald-100 text-emerald-800 border-emerald-300",
  };
  return colors[status] || "bg-gray-100 text-gray-800 border-gray-300";
};

export const getStatusLabel = (status) => {
  const labels = {
    PENDING: "Menunggu Verifikasi",
    ASSIGNED: "Teknisi Ditugaskan",
    INSTALLED: "Instalasi Selesai",
    ACTIVE: "Aktif",
  };
  return labels[status] || status;
};

// Ticket Status Helpers
export const getTicketStatusColor = (status) => {
  const colors = {
    OPEN: "bg-rose-100 text-rose-800 border-rose-300",
    ASSIGNED: "bg-amber-100 text-amber-800 border-amber-300",
    IN_PROGRESS: "bg-blue-100 text-blue-800 border-blue-300",
    RESOLVED: "bg-green-100 text-green-800 border-green-300",
  };
  return colors[status] || "bg-gray-100 text-gray-800 border-gray-300";
};

export const getTicketStatusLabel = (status) => {
  const labels = {
    OPEN: "Menunggu Penanganan",
    ASSIGNED: "Teknisi Ditugaskan",
    IN_PROGRESS: "Sedang Diperbaiki",
    RESOLVED: "Selesai",
  };
  return labels[status] || status;
};

export const ticketCategories = [
  { value: "No Internet", label: "Tidak Ada Internet", icon: "AlertTriangle" },
  { value: "Slow Connection", label: "Koneksi Lambat", icon: "TrendingDown" },
  { value: "Broken Equipment", label: "Perangkat Rusak", icon: "Wrench" },
  { value: "Other", label: "Lainnya", icon: "HelpCircle" },
];
