"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, query, where, orderBy, onSnapshot } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";
import { Booking } from "@/types";
import { format } from "date-fns";

export default function ClientShootsPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "bookings"),
      where("clientId", "==", user.uid),
      orderBy("date", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const bookingsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Booking[];
      setBookings(bookingsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  if (loading) {
    return <div className="text-black/50 font-serif italic">Loading your shoots...</div>;
  }

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-serif">My Shoots</h1>
        <p className="text-black/50 mt-2 text-sm uppercase tracking-widest">History & Upcoming Sessions</p>
      </header>

      <div className="space-y-6">
        {bookings.length === 0 ? (
          <div className="bg-[#f9f9f9] border border-black/5 p-20 text-center rounded-lg">
            <p className="text-black/30 font-serif italic text-lg">No shoot history found yet.</p>
            <button className="mt-6 px-8 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest rounded transition-transform hover:scale-105">
              Book Your First Shoot
            </button>
          </div>
        ) : (
          bookings.map((booking) => (
            <div key={booking.id} className="group border-b border-black/10 pb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex gap-10 items-center">
                <div className="text-center min-w-[70px]">
                  <p className="text-[10px] uppercase tracking-widest text-black/40 mb-1">
                    {booking.date?.toDate ? format(booking.date.toDate(), "MMM") : "N/A"}
                  </p>
                  <p className="text-4xl font-serif leading-none">
                    {booking.date?.toDate ? format(booking.date.toDate(), "dd") : "--"}
                  </p>
                </div>

                <div className="space-y-1">
                  <h3 className="text-2xl font-serif italic">{booking.shootType}</h3>
                  <p className="text-xs text-black/40 uppercase tracking-widest">{booking.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
                <div className="text-right">
                  <span className={`text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full ${
                    booking.status === 'confirmed' ? 'bg-blue-50 text-blue-600' :
                    booking.status === 'completed' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                  }`}>
                    {booking.status}
                  </span>
                </div>
                <button className="text-sm font-medium border-b border-black py-1 hover:text-black/60 hover:border-black/30 transition-all">
                  View Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
