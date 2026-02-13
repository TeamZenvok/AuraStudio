"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from "firebase/firestore";
import { Gallery } from "@/types";
import { format } from "date-fns";

export default function AdminGalleriesPage() {
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newGallery, setNewGallery] = useState({
    title: "",
    category: "wedding",
    clientId: "",
    isPrivate: true,
  });

  useEffect(() => {
    const q = query(collection(db, "galleries"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const galleriesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Gallery[];
      setGalleries(galleriesData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "galleries"), {
        ...newGallery,
        photos: [],
        createdAt: serverTimestamp(),
        slug: newGallery.title.toLowerCase().replace(/ /g, "-"),
      });
      setShowModal(false);
      setNewGallery({ title: "", category: "wedding", clientId: "", isPrivate: true });
    } catch (error) {
      console.error("Error creating gallery:", error);
    }
  };

  if (loading) {
    return <div className="text-white/50 font-serif italic">Loading galleries...</div>;
  }

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-serif italic">Gallery Management</h1>
          <p className="text-white/40 text-sm mt-1 uppercase tracking-widest">Client Deliverables & Portfolio</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="px-6 py-2 bg-white text-black text-xs font-bold uppercase tracking-widest rounded hover:bg-white/90 transition-colors"
        >
          New Gallery
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {galleries.map((gallery) => (
          <div key={gallery.id} className="bg-white/5 border border-white/10 rounded-lg overflow-hidden group">
            <div className="aspect-video bg-white/5 relative">
              {gallery.coverImage ? (
                <img src={gallery.coverImage} alt={gallery.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white/10 italic text-xs">No Cover Image</div>
              )}
              <div className="absolute top-4 right-4">
                <span className={`text-[8px] uppercase tracking-widest px-2 py-1 rounded ${gallery.isPrivate ? 'bg-amber-500/20 text-amber-400' : 'bg-green-500/20 text-green-400'}`}>
                  {gallery.isPrivate ? 'Private' : 'Public'}
                </span>
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-serif italic text-lg">{gallery.title}</h3>
              <div className="flex justify-between items-center mt-4">
                <span className="text-[10px] text-white/40 uppercase tracking-widest">{gallery.category}</span>
                <button className="text-[10px] text-white/60 hover:text-white underline uppercase tracking-widest transition-colors">Manage Photos</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Basic Modal for creation */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-zinc-900 border border-white/10 p-10 rounded-lg max-w-md w-full space-y-8">
            <h2 className="text-2xl font-serif italic">Create New Gallery</h2>
            <form onSubmit={handleCreate} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40">Gallery Title</label>
                <input 
                  type="text" 
                  required
                  className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-white/30"
                  value={newGallery.title}
                  onChange={e => setNewGallery({...newGallery, title: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40">Category</label>
                <select 
                  className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white focus:outline-none"
                  value={newGallery.category}
                  onChange={e => setNewGallery({...newGallery, category: e.target.value as any})}
                >
                  <option value="wedding" className="bg-zinc-900">Wedding</option>
                  <option value="portrait" className="bg-zinc-900">Portrait</option>
                  <option value="commercial" className="bg-zinc-900">Commercial</option>
                  <option value="studio" className="bg-zinc-900">Studio</option>
                </select>
              </div>
              <div className="flex gap-4 pt-4">
                <button type="submit" className="flex-1 bg-white text-black py-3 text-xs font-bold uppercase tracking-widest rounded">Create</button>
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 border border-white/10 text-white py-3 text-xs font-bold uppercase tracking-widest rounded">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
