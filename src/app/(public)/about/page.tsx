"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

export default function AboutPage() {
  return (
    <div className="pt-40 pb-32">
      <Container>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-24"
          >
            <h1 className="text-6xl md:text-8xl font-serif mb-8 italic">The Narrative</h1>
            <p className="text-xl text-gray-400 leading-relaxed italic">
              "We don't just capture what it looks like. We capture what it feels like."
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
            <div className="aspect-[3/4] overflow-hidden bg-zinc-900">
              <img 
                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=1000" 
                alt="Founder" 
                className="w-full h-full object-cover grayscale"
              />
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl font-serif italic">Our Story</h2>
              <p className="text-gray-400 leading-relaxed">
                Founded in 2018, Aura Studio began with a simple mission: to elevate wedding and portrait photography to an editorial art form. We saw a gap between generic commercial photography and the high-fashion aesthetic found in global publications.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Today, we are a collective of visual storytellers, art directors, and editors dedicated to providing a premium experience for clients who value authenticity and cinematic beauty.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            {[
              { label: "Commissioned Shoots", value: "450+" },
              { label: "Global Destinations", value: "12" },
              { label: "Awards Won", value: "15" },
            ].map((stat, i) => (
              <div key={i} className="p-8 border border-white/5">
                <div className="text-5xl font-serif mb-2">{stat.value}</div>
                <div className="text-xs uppercase tracking-[0.2em] text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
