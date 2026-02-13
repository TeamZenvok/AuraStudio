"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Check } from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Weddings & Elopements",
    description: "Cinematic storytelling for your most intimate and grand moments. We focus on raw emotions and timeless aesthetics.",
    price: "Starts from ₹1,50,000",
    features: ["10+ Hours Coverage", "2 Photographers", "High-res Digital Gallery", "Luxury Photo Album", "Same-day Highlights"],
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Editorial Portraits",
    description: "High-end portraiture for individuals, artists, and professionals. Designed for magazines, portfolios, and personal branding.",
    price: "Starts from ₹25,000",
    features: ["4 Hour Session", "Professional Retouching", "Style Consultation", "Private Online Gallery", "Commercial Usage Rights"],
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=1000"
  },
  {
    title: "Commercial & Branding",
    description: "Visual identity for brands that want to stand out. High-impact imagery for campaigns, social media, and websites.",
    price: "Custom Quote",
    features: ["Full Day Production", "Art Direction", "Advanced Retouching", "Brand Alignment", "Multiple Deliverable Formats"],
    img: "https://images.unsplash.com/photo-1491336477066-31156b5e4f35?auto=format&fit=crop&q=80&w=1000"
  }
];

export default function ServicesPage() {
  return (
    <div className="pt-40 pb-32">
      <Container>
        <div className="max-w-3xl mb-20">
          <h1 className="text-5xl md:text-7xl font-serif mb-8 italic">The Services</h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            We provide a range of specialized photography services, each tailored to meet the highest standards of editorial quality and artistic expression.
          </p>
        </div>

        <div className="space-y-32">
          {services.map((service, i) => (
            <div key={i} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}>
              <div className="flex-1 w-full">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="relative aspect-[4/5] overflow-hidden bg-zinc-900"
                >
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                </motion.div>
              </div>
              
              <div className="flex-1 space-y-8">
                <h2 className="text-4xl font-serif italic">{service.title}</h2>
                <p className="text-gray-400 text-lg leading-relaxed">{service.description}</p>
                <div className="pt-6 border-t border-white/10">
                  <span className="text-sm uppercase tracking-widest text-gray-500 block mb-6">Investment</span>
                  <p className="text-2xl font-serif mb-8">{service.price}</p>
                  <ul className="space-y-4 mb-10">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-3 text-sm text-gray-300 uppercase tracking-wider">
                        <Check className="w-4 h-4 text-white" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link href="/booking">
                    <Button variant="outline" className="w-full md:w-auto">Request Custom Quote</Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
