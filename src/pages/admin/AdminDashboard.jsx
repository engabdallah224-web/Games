import {
  Users,
  ShoppingCart,
  CreditCard,
  TrendingUp,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { categorySplit, kpis, monthlyRevenue, recentOrders, weeklySales } from "./adminData";

function StatCard({ title, value, delta, icon: Icon }) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-lg p-5 relative overflow-hidden">
      <div className="text-xs font-bold text-white/70">{title}</div>
      <div className="mt-2 text-3xl font-extrabold">{value}</div>
      <div className="mt-2 text-sm text-emerald-400 font-semibold">
        ↑ {delta} from last month
      </div>

      <div className="absolute right-5 top-5 w-12 h-12 rounded-2xl bg-orange-500/15 border border-orange-400/25 flex items-center justify-center">
        <Icon className="text-orange-300" size={22} />
      </div>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-white rounded-2xl border shadow-sm p-5">
      <div className="font-extrabold text-slate-900">{title}</div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

const PIE_COLORS = ["#1e40af", "#f97316", "#8b5cf6", "#10b981"];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <div className="text-2xl font-extrabold">Dashboard</div>
        <div className="text-sm text-slate-500">Welcome back, manage your store</div>
      </div>

      {/* KPI ROW */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <StatCard
          title="TOTAL CUSTOMERS"
          value={kpis.customers.toLocaleString()}
          delta={`${kpis.customersDelta}%`}
          icon={Users}
        />
        <StatCard
          title="TOTAL ORDERS"
          value={kpis.orders.toLocaleString()}
          delta={`${kpis.ordersDelta}%`}
          icon={ShoppingCart}
        />
        <StatCard
          title="TOTAL REVENUE"
          value={`$${kpis.revenue.toLocaleString()}`}
          delta={`${kpis.revenueDelta}%`}
          icon={CreditCard}
        />
        <StatCard
          title="MONTHLY GROWTH"
          value={`${kpis.growth}%`}
          delta={`${kpis.growthDelta}%`}
          icon={TrendingUp}
        />
      </div>

      {/* CHARTS ROW */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2">
          <Card title="Weekly Sales & Orders">
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklySales}>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="orders" />
                  <Bar dataKey="sales" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <Card title="Product Categories">
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categorySplit}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >
                  {categorySplit.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Revenue + Recent Orders */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2">
          <Card title="Monthly Revenue Trend">
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyRevenue}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" />
                  <Line type="monotone" dataKey="orders" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <Card title="Recent Orders">
          <div className="space-y-3">
            {recentOrders.map((o) => (
              <div
                key={o.id}
                className="flex items-center justify-between rounded-xl border p-3 hover:bg-slate-50 transition"
              >
                <div>
                  <div className="font-bold text-slate-900">{o.id}</div>
                  <div className="text-xs text-slate-500">{o.customer} • {o.item}</div>
                </div>
                <div className="text-right">
                  <div className="font-extrabold">${o.amount}</div>
                  <div className={`text-xs font-bold ${
                    o.status === "Completed" ? "text-emerald-600" :
                    o.status === "Pending" ? "text-amber-600" : "text-red-600"
                  }`}>
                    {o.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}