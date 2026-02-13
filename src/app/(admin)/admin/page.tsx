"use client";

import { useAuth } from "@/context/AuthContext";

export default function AdminDashboard() {
  const { profile } = useAuth();

  const stats = [
    { label: "New Leads", value: "12", trend: "+20%", color: "text-blue-400" },
    { label: "Active Bookings", value: "8", trend: "+5%", color: "text-green-400" },
    { label: "Pending Payments", value: "₹45,000", trend: "-10%", color: "text-amber-400" },
    { label: "Total Revenue", value: "₹2.4L", trend: "+15%", color: "text-white" },
  ];

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl font-serif">Welcome back, {profile?.displayName?.split(' ')[0] || 'Admin'}</h1>
        <p className="text-white/50 mt-2 text-sm uppercase tracking-widest">Studio Performance Overview</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white/5 border border-white/10 p-6 rounded-lg">
            <p className="text-white/40 text-xs uppercase tracking-widest mb-4">{stat.label}</p>
            <div className="flex items-baseline justify-between">
              <h2 className={`text-2xl font-medium ${stat.color}`}>{stat.value}</h2>
              <span className="text-[10px] text-white/30">{stat.trend}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Recent Leads */}
        <section className="bg-white/5 border border-white/10 rounded-lg overflow-hidden">
          <div className="p-6 border-b border-white/10 flex justify-between items-center">
            <h3 className="font-serif text-lg italic">Recent Leads</h3>
            <button className="text-xs text-white/40 hover:text-white transition-colors">View All</button>
          </div>
          <div className="divide-y divide-white/10">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-6 flex items-center justify-between hover:bg-white/5 transition-colors">
                <div>
                  <h4 className="text-sm font-medium">Ananya Sharma</h4>
                  <p className="text-xs text-white/40 mt-1">Wedding • Dec 12, 2025</p>
                </div>
                <span className="px-2 py-1 bg-blue-500/10 text-blue-400 text-[10px] uppercase tracking-widest rounded">New</span>
              </div>
            ))}
          </div>
        </section>

        {/* Upcoming Shoots */}
        <section className="bg-white/5 border border-white/10 rounded-lg overflow-hidden">
          <div className="p-6 border-b border-white/10 flex justify-between items-center">
            <h3 className="font-serif text-lg italic">Upcoming Shoots</h3>
            <button className="text-xs text-white/40 hover:text-white transition-colors">Calendar</button>
          </div>
          <div className="divide-y divide-white/10">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-6 flex items-center justify-between hover:bg-white/5 transition-colors">
                <div>
                  <h4 className="text-sm font-medium">Modern Studio Session</h4>
                  <p className="text-xs text-white/40 mt-1">Commercial • Today, 2:00 PM</p>
                </div>
                <span className="px-2 py-1 bg-green-500/10 text-green-400 text-[10px] uppercase tracking-widest rounded">Confirmed</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
