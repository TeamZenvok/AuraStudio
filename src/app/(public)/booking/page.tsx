"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Input, TextArea } from "@/components/ui/Input";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function BookingPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    shootType: "wedding",
    date: "",
    location: "",
    requirements: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, "leads"), {
        ...formData,
        status: "new",
        createdAt: serverTimestamp(),
      });
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting lead:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="pt-60 pb-40">
        <Container className="text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif mb-8 italic">Thank You.</h1>
            <p className="text-xl text-gray-400 max-w-xl mx-auto leading-relaxed">
              Your inquiry has been received. Our team will review your requirements and get back to you within 24-48 hours.
            </p>
            <Button className="mt-12" onClick={() => window.location.href = "/"}>Back to Home</Button>
          </motion.div>
        </Container>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-32">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="text-5xl md:text-7xl font-serif mb-8 italic">Check Availability</h1>
            <p className="text-xl text-gray-400 leading-relaxed mb-12">
              Our calendar fills up quickly. To ensure we can give your project the attention it deserves, please provide as much detail as possible.
            </p>
            
            <div className="space-y-8">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-white mb-4 font-bold">Inquiry Process</h4>
                <ul className="space-y-4 text-sm text-gray-500 uppercase tracking-wider">
                  <li>1. Submit Inquiry Form</li>
                  <li>2. Discovery Call & Quotation</li>
                  <li>3. Booking & Contract Signing</li>
                  <li>4. Creative Planning Session</li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-xs uppercase tracking-widest text-white mb-4 font-bold">Direct Contact</h4>
                <p className="text-gray-400">bookings@aurastudio.com</p>
                <p className="text-gray-400">+91 98765 43210</p>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-luxury-gray p-8 md:p-12 border border-white/5"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input 
                  label="Full Name" 
                  placeholder="John Doe" 
                  required 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
                <Input 
                  label="Email Address" 
                  type="email" 
                  placeholder="john@example.com" 
                  required 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input 
                  label="Phone Number" 
                  type="tel" 
                  placeholder="+91 ..." 
                  required 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gray-400 font-medium">Shoot Type</label>
                  <select 
                    className="w-full bg-luxury-gray border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors"
                    value={formData.shootType}
                    onChange={(e) => setFormData({...formData, shootType: e.target.value})}
                  >
                    <option value="wedding">Wedding</option>
                    <option value="portrait">Portrait</option>
                    <option value="commercial">Commercial</option>
                    <option value="studio">Studio</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Input 
                  label="Preferred Date" 
                  type="date" 
                  required 
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
                <Input 
                  label="Location" 
                  placeholder="Mumbai, etc." 
                  required 
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                />
              </div>

              <TextArea 
                label="Tell us about your requirements" 
                placeholder="Share your vision, expected number of hours, etc." 
                required 
                value={formData.requirements}
                onChange={(e) => setFormData({...formData, requirements: e.target.value})}
              />

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Processing..." : "Submit Inquiry"}
              </Button>
            </form>
          </motion.div>
        </div>
      </Container>
    </div>
  );
}
