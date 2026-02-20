export const kpis = {
  customers: 2456,
  orders: 8945,
  revenue: 124560,
  growth: 23.8,
  customersDelta: 12.5,
  ordersDelta: 8.3,
  revenueDelta: 15.2,
  growthDelta: 5.1,
};

export const weeklySales = [
  { day: "Mon", sales: 12000, orders: 320 },
  { day: "Tue", sales: 13500, orders: 360 },
  { day: "Wed", sales: 11000, orders: 290 },
  { day: "Thu", sales: 15500, orders: 420 },
  { day: "Fri", sales: 18500, orders: 480 },
  { day: "Sat", sales: 22500, orders: 610 },
  { day: "Sun", sales: 19000, orders: 520 },
];

export const monthlyRevenue = [
  { month: "Jan", revenue: 42000, orders: 1200 },
  { month: "Feb", revenue: 51000, orders: 1400 },
  { month: "Mar", revenue: 47000, orders: 1350 },
  { month: "Apr", revenue: 59000, orders: 1650 },
  { month: "May", revenue: 75000, orders: 2100 },
  { month: "Jun", revenue: 82000, orders: 2300 },
];

export const categorySplit = [
  { name: "PUBG UC", value: 35 },
  { name: "Free Fire", value: 28 },
  { name: "COD CP", value: 22 },
  { name: "ML Diamonds", value: 15 },
];

export const recentOrders = [
  { id: "ORD-1201", customer: "Ahmed Mohamed", item: "PUBG 660 UC", amount: 10.25, status: "Completed", date: "2024-03-20" },
  { id: "ORD-1202", customer: "Fatima Hassan", item: "Free Fire 530 Diamonds", amount: 5.5, status: "Completed", date: "2024-03-20" },
  { id: "ORD-1203", customer: "Mohamed Ali", item: "Prime (1 month)", amount: 1.5, status: "Pending", date: "2024-03-19" },
  { id: "ORD-1204", customer: "Zahra Ibrahim", item: "eFootball 1040 Coins", amount: 9.99, status: "Failed", date: "2024-03-19" },
];

export const customers = [
  { name: "Ahmed Mohamed", email: "ahmed@email.com", phone: "+252615000001", status: "Active" },
  { name: "Fatima Hassan", email: "fatima@email.com", phone: "+252615000002", status: "Active" },
  { name: "Mohamed Ali", email: "mohamed@email.com", phone: "+252615000003", status: "Inactive" },
  { name: "Zahra Ibrahim", email: "zahra@email.com", phone: "+252615000004", status: "Active" },
  { name: "Hassan Abdi", email: "hassan@email.com", phone: "+252615000005", status: "Active" },
  { name: "Amina Saleh", email: "amina@email.com", phone: "+252615000006", status: "Active" },
];

export const paymentStats = {
  totalRevenue: 398.91,
  successful: 6,
  pending: 0,
  failed: 0,
};

export const transactions = [
  { id: "TXN-5001", customer: "Ahmed Mohamed", phone: "1234567890", orderId: "ORD-001", amount: 45.99, method: "Card", status: "Completed", date: "2024-03-20" },
  { id: "TXN-5002", customer: "Fatima Hassan", phone: "0987654321", orderId: "ORD-002", amount: 69.98, method: "Mobile Money", status: "Completed", date: "2024-03-20" },
  { id: "TXN-5003", customer: "Mohamed Ali", phone: "1122334455", orderId: "ORD-003", amount: 89.99, method: "Card", status: "Completed", date: "2024-03-19" },
  { id: "TXN-5004", customer: "Zahra Ibrahim", phone: "5544332211", orderId: "ORD-004", amount: 77.97, method: "Mobile Money", status: "Completed", date: "2024-03-19" },
  { id: "TXN-5005", customer: "Hassan Abdi", phone: "6677889900", orderId: "ORD-005", amount: 79.99, method: "Card", status: "Completed", date: "2024-03-18" },
  { id: "TXN-5006", customer: "Amina Saleh", phone: "0099887766", orderId: "ORD-006", amount: 34.99, method: "Mobile Money", status: "Completed", date: "2024-03-18" },
];

export const contentProducts = [
  { title: "PUBG Mobile", badge: "EXTRA DISCOUNT" },
  { title: "PUBG Korean", badge: "PAYMENT OFFER" },
  { title: "eFootball", badge: "EXTRA BONUS" },
  { title: "Free Fire", badge: "EXTRA BONUS" },
  { title: "Prime & Prime Plus", badge: "PAYMENT OFFER" },
  { title: "Growth Pack GLOBAL", badge: "EXTRA DISCOUNT" },
];