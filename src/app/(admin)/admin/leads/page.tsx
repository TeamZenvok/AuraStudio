"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { Lead } from "@/types";
import { format } from "date-fns";

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "leads"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const leadsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Lead[];
      setLeads(leadsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const updateStatus = async (leadId: string, status: Lead['status']) => {
    try {
      await updateDoc(doc(db, "leads", leadId), { status });
    } catch (error) {
      console.error("Error updating lead status:", error);
    }
  };

  const deleteLead = async (leadId: string) => {
    if (window.confirm("Are you sure you want to delete this lead?")) {
      try {
        await deleteDoc(doc(db, "leads", leadId));
      } catch (error) {
        console.error("Error deleting lead:", error);
      }
    }
  };

  if (loading) {
    return <div className="text-white/50 font-serif italic">Loading leads...</div>;
  }

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-serif italic">Lead Management</h1>
          <p className="text-white/40 text-sm mt-1 uppercase tracking-widest">Inquiries from public website</p>
        </div>
      </header>

      <div className="bg-white/5 border border-white/10 rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 border-b border-white/10 text-[10px] uppercase tracking-widest text-white/40">
            <tr>
              <th className="px-6 py-4 font-medium">Date</th>
              <th className="px-6 py-4 font-medium">Name</th>
              <th className="px-6 py-4 font-medium">Shoot Type</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {leads.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center text-white/30 italic">No leads found.</td>
              </tr>
            ) : (
              leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-6 py-6 text-xs text-white/60">
                    {lead.createdAt?.toDate ? format(lead.createdAt.toDate(), "MMM dd, yyyy") : "N/A"}
                  </td>
                  <td className="px-6 py-6">
                    <div className="text-sm font-medium">{lead.name}</div>
                    <div className="text-xs text-white/40 mt-1">{lead.email}</div>
                  </td>
                  <td className="px-6 py-6">
                    <span className="text-[10px] uppercase tracking-widest bg-white/5 px-2 py-1 rounded">
                      {lead.shootType}
                    </span>
                  </td>
                  <td className="px-6 py-6">
                    <select
                      value={lead.status}
                      onChange={(e) => updateStatus(lead.id, e.target.value as Lead['status'])}
                      className={`text-[10px] uppercase tracking-widest bg-transparent border-none focus:ring-0 p-0 cursor-pointer ${
                        lead.status === 'new' ? 'text-blue-400' :
                        lead.status === 'booked' ? 'text-green-400' :
                        lead.status === 'cancelled' ? 'text-red-400' : 'text-amber-400'
                      }`}
                    >
                      <option value="new" className="bg-zinc-900">New</option>
                      <option value="contacted" className="bg-zinc-900">Contacted</option>
                      <option value="booked" className="bg-zinc-900">Booked</option>
                      <option value="cancelled" className="bg-zinc-900">Cancelled</option>
                    </select>
                  </td>
                  <td className="px-6 py-6">
                    <button 
                      onClick={() => deleteLead(lead.id)}
                      className="text-white/20 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
