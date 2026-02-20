import { Download } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, LineChart, Line } from "recharts";
import { monthlyRevenue } from "./adminData";

function DarkCard({ title, value }) {
  return (
    <div className="rounded-2xl bg-[#162338] text-white shadow-lg p-5 border border-white/5">
      <div className="text-xs font-bold text-white/70">{title}</div>
      <div className="mt-2 text-3xl font-extrabold">{value}</div>
    </div>
  );
}

function DarkPanel({ title, children }) {
  return (
    <div className="rounded-2xl bg-[#162338] text-white shadow-lg p-5 border border-white/5">
      <div className="font-extrabold">{title}</div>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export default function AdminReports() {
  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-2xl font-extrabold">Reports</div>
          <div className="text-sm text-slate-500">Analyze your business performance</div>
        </div>

        <button className="h-10 px-4 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold inline-flex items-center gap-2">
          <Download size={18} />
          Generate Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <DarkCard title="AVG ORDER VALUE" value="$65.42" />
        <DarkCard title="CONVERSION RATE" value="8.5%" />
        <DarkCard title="CUSTOMER RETENTION" value="92%" />
        <DarkCard title="REPEAT CUSTOMERS" value="68%" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        <DarkPanel title="Monthly Sales & Orders">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyRevenue}>
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Legend />
                <Bar dataKey="orders" />
                <Bar dataKey="revenue" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </DarkPanel>

        <DarkPanel title="Customer Growth Trend">
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={[
                  { month: "Jan", customers: 400 },
                  { month: "Feb", customers: 480 },
                  { month: "Mar", customers: 450 },
                  { month: "Apr", customers: 520 },
                  { month: "May", customers: 610 },
                  { month: "Jun", customers: 720 },
                ]}
              >
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="customers" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </DarkPanel>
      </div>
    </div>
  );
}