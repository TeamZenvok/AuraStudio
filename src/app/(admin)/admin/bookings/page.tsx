"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, onSnapshot, doc, updateDoc } from "firebase/firestore";
import { Booking } from "@/types";
import { format } from "date-fns";

export default function BookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "bookings"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const bookingsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Booking[];
      setBookings(bookingsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const updateStatus = async (bookingId: string, status: Booking['status']) => {
    try {
      await updateDoc(doc(db, "bookings", bookingId), { status });
    } catch (error) {
      console.error("Error updating booking status:", error);
    }
  };

  if (loading) {
    return <div className="text-white/50 font-serif italic">Loading bookings...</div>;
  }

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-serif italic">Active Bookings</h1>
          <p className="text-white/40 text-sm mt-1 uppercase tracking-widest">Confirmed studio sessions</p>
        </div>
        <button className="px-6 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest rounded hover:bg-white/90 transition-colors">
          Create Booking
        </button>
      </header>

      <div className="grid grid-cols-1 gap-6">
        {bookings.length === 0 ? (
          <div className="bg-white/5 border border-white/10 p-12 text-center text-white/30 italic rounded-lg">
            No active bookings found.
          </div>
        ) : (
          bookings.map((booking) => (
            <div key={booking.id} className="bg-white/5 border border-white/10 p-6 rounded-lg flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex gap-8 items-center flex-1">
                <div className="text-center min-w-[80px]">
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">
                    {booking.date?.toDate ? format(booking.date.toDate(), "MMM") : "N/A"}
                  </p>
                  <p className="text-3xl font-serif leading-none">
                    {booking.date?.toDate ? format(booking.date.toDate(), "dd") : "--"}
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-serif italic">{booking.shootType}</h3>
                  <p className="text-xs text-white/50 mt-1 uppercase tracking-wider">{booking.location}</p>
                </div>

                <div className="hidden lg:block">
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Total Amount</p>
                  <p className="text-sm font-medium">₹{booking.totalAmount?.toLocaleString()}</p>
                </div>
                
                <div className="hidden lg:block">
                  <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Paid</p>
                  <p className="text-sm font-medium text-green-400">₹{booking.paidAmount?.toLocaleString()}</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <select
                  value={booking.status}
                  onChange={(e) => updateStatus(booking.id, e.target.value as Booking['status'])}
                  className={`text-[10px] uppercase tracking-widest bg-white/5 border border-white/10 rounded px-3 py-2 cursor-pointer focus:ring-0 ${
                    booking.status === 'confirmed' ? 'text-blue-400' :
                    booking.status === 'completed' ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  <option value="confirmed" className="bg-zinc-900">Confirmed</option>
                  <option value="completed" className="bg-zinc-900">Completed</option>
                  <option value="cancelled" className="bg-zinc-900">Cancelled</option>
                </select>
                
                <button className="text-[10px] uppercase tracking-widest text-white/40 hover:text-white underline transition-colors">
                  Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
