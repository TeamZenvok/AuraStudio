"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ChevronRight, ArrowDown } from "lucide-react";

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center overflow-hidden">
        {/* Background Image Placeholder */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=2070" 
            alt="Hero Background" 
            className="w-full h-full object-cover scale-105 animate-[pulse_10s_ease-in-out_infinite]"
          />
        </div>

        <Container className="relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <span className="text-xs uppercase tracking-[0.5em] text-white/60 mb-6 block font-medium">
              Editorial Photography Studio
            </span>
            <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-[1.1] luxury-text-gradient">
              We Don't Take Photos. <br />
              <span className="italic">We Tell Stories.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-xl leading-relaxed">
              Capturing the raw essence of human connection through a cinematic lens. Based in Mumbai, serving worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link href="/booking">
                <Button size="lg" className="group">
                  Check Availability
                  <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button size="lg" variant="outline">
                  View Portfolio
                </Button>
              </Link>
            </div>
          </motion.div>
        </Container>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 text-white/40"
        >
          <ArrowDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* Signature Categories */}
      <section className="py-32 bg-luxury-black">
        <Container>
          <div className="flex justify-between items-end mb-20">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-serif mb-6 italic">Signature Work</h2>
              <p className="text-gray-400">Discover our core specialties, each delivered with an editorial eye and timeless aesthetic.</p>
            </div>
            <Link href="/portfolio" className="hidden md:block text-xs uppercase tracking-widest border-b border-white/20 pb-2 hover:border-white transition-colors">
              Explore All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Weddings", img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1000", href: "/portfolio?cat=weddings" },
              { title: "Portraits", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1000", href: "/portfolio?cat=portraits" },
              { title: "Commercial", img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1000", href: "/portfolio?cat=commercial" },
            ].map((cat, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="group relative h-[600px] overflow-hidden bg-zinc-900"
              >
                <Link href={cat.href}>
                  <img 
                    src={cat.img} 
                    alt={cat.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-10 left-10">
                    <h3 className="text-3xl font-serif italic text-white mb-2">{cat.title}</h3>
                    <span className="text-xs uppercase tracking-widest text-white/60 group-hover:text-white transition-colors">View Collection</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Lead Magnet CTA */}
      <section className="py-40 relative overflow-hidden bg-white text-black">
        <Container className="text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-serif mb-10 italic">Ready to tell your story?</h2>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Our 2026 calendar is now open for bookings. We only take a limited number of commissions each year to ensure uncompromising quality.
          </p>
          <Link href="/booking">
            <Button size="lg" className="bg-black text-white hover:bg-zinc-800">
              Inquire Now
            </Button>
          </Link>
        </Container>
        {/* Subtle decorative text */}
        <div className="absolute -bottom-20 -left-20 text-[20vw] font-serif opacity-[0.03] pointer-events-none select-none italic whitespace-nowrap">
          The Narrative
        </div>
      </section>
    </div>
  );
}
