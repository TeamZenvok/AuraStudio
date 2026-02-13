"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, query, where, orderBy, onSnapshot } from "firebase/firestore";
import { useAuth } from "@/context/AuthContext";
import { Gallery } from "@/types";

export default function ClientGalleriesPage() {
  const { user } = useAuth();
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "galleries"),
      where("clientId", "==", user.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const galleriesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Gallery[];
      setGalleries(galleriesData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  if (loading) {
    return <div className="text-black/50 font-serif italic">Loading your galleries...</div>;
  }

  return (
    <div className="space-y-12">
      <header>
        <h1 className="text-4xl font-serif">Private Galleries</h1>
        <p className="text-black/50 mt-2 text-sm uppercase tracking-widest">Your Professional Deliverables</p>
      </header>

      {galleries.length === 0 ? (
        <div className="bg-[#f9f9f9] border border-black/5 p-20 text-center rounded-lg">
          <p className="text-black/30 font-serif italic text-lg">No private galleries shared yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {galleries.map((gallery) => (
            <div key={gallery.id} className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden bg-gray-100 rounded-sm mb-4 relative">
                {gallery.coverImage ? (
                  <img 
                    src={gallery.coverImage} 
                    alt={gallery.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                ) : (
                  <div className="w-full h-full bg-black/5" />
                )}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-xs uppercase tracking-widest border border-white px-6 py-2">View Story</span>
                </div>
              </div>
              <h3 className="font-serif text-xl italic">{gallery.title}</h3>
              <div className="flex justify-between items-center mt-2">
                <p className="text-[10px] text-black/40 uppercase tracking-widest">{gallery.category}</p>
                <p className="text-[10px] text-black/40 uppercase tracking-widest">{gallery.photos?.length || 0} Photos</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
