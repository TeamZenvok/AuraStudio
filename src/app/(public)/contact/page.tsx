"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Input, TextArea } from "@/components/ui/Input";
import { Mail, Phone, MapPin, Instagram, Twitter, Facebook } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-40 pb-32">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="text-5xl md:text-7xl font-serif mb-8 italic">Get in Touch</h1>
            <p className="text-xl text-gray-400 leading-relaxed mb-12">
              Whether you have a specific project in mind or just want to say hello, we'd love to hear from you.
            </p>

            <div className="space-y-10">
              <div className="flex items-start gap-6">
                <div className="p-3 border border-white/10">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-white mb-2 font-bold">Email</h4>
                  <p className="text-gray-400">hello@aurastudio.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="p-3 border border-white/10">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-white mb-2 font-bold">Phone</h4>
                  <p className="text-gray-400">+91 98765 43210</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="p-3 border border-white/10">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-white mb-2 font-bold">Studio</h4>
                  <p className="text-gray-400">Lower Parel, Mumbai<br />Maharashtra, India</p>
                </div>
              </div>
            </div>

            <div className="mt-16 pt-16 border-t border-white/5">
              <h4 className="text-xs uppercase tracking-widest text-white mb-8 font-bold">Follow Us</h4>
              <div className="flex gap-4">
                {[Instagram, Twitter, Facebook].map((Icon, i) => (
                  <button key={i} className="p-4 border border-white/10 hover:border-white transition-colors group">
                    <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-luxury-gray p-8 md:p-12 border border-white/5"
          >
            <form className="space-y-6">
              <Input label="Your Name" placeholder="Jane Doe" required />
              <Input label="Email Address" type="email" placeholder="jane@example.com" required />
              <Input label="Subject" placeholder="General Inquiry" required />
              <TextArea label="Message" placeholder="How can we help you?" required />
              <Button type="submit" className="w-full">Send Message</Button>
            </form>
          </motion.div>
        </div>
      </Container>
    </div>
  );
}
