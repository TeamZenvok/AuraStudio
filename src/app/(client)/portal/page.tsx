"use client";

import { useAuth } from "@/context/AuthContext";

export default function ClientDashboard() {
  const { profile } = useAuth();

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-serif">Hello, {profile?.displayName?.split(' ')[0] || 'Client'}</h1>
        <p className="text-black/50 mt-2 text-sm uppercase tracking-widest">Your Photography Journey</p>
      </header>

      {/* Active Shoot Status */}
      <section className="bg-black text-white p-8 rounded-lg flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="space-y-2">
          <span className="text-[10px] uppercase tracking-widest text-white/40">Current Project</span>
          <h2 className="text-2xl font-serif italic">The Sharma Wedding</h2>
          <p className="text-white/60 text-sm">Post-production in progress • Expected: Jan 20, 2026</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-2 bg-white text-black text-sm font-medium rounded hover:bg-white/90 transition-colors">
            View Progress
          </button>
          <button className="px-6 py-2 border border-white/20 text-white text-sm font-medium rounded hover:bg-white/5 transition-colors">
            Contact Studio
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Recent Deliveries */}
        <section className="space-y-6">
          <h3 className="font-serif text-xl italic border-b border-black/5 pb-4">Recent Deliveries</h3>
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-video bg-gray-100 mb-3 overflow-hidden rounded-sm">
                  <div className="w-full h-full bg-black/5 group-hover:bg-black/10 transition-colors" />
                </div>
                <h4 className="font-medium text-sm">Engagement Session - High Res</h4>
                <p className="text-xs text-black/40 mt-1">428 Photos • Delivered Dec 5, 2025</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pending Actions */}
        <section className="space-y-6">
          <h3 className="font-serif text-xl italic border-b border-black/5 pb-4">Pending Actions</h3>
          <div className="space-y-4">
            <div className="p-4 border border-black/5 bg-[#fcfcfc] flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium">Select Photos for Album</h4>
                <p className="text-xs text-black/40 mt-1">Due by Jan 10, 2026</p>
              </div>
              <button className="text-xs underline font-medium">Start Now</button>
            </div>
            <div className="p-4 border border-black/5 bg-[#fcfcfc] flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium">Sign Shoot Agreement</h4>
                <p className="text-xs text-black/40 mt-1">Reception Ceremony</p>
              </div>
              <button className="text-xs underline font-medium">View PDF</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
