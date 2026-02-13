"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import Link from "next/link";

const posts = [
  {
    title: "The Art of Natural Light in Editorial Portraits",
    excerpt: "Discover how we harness the power of golden hour to create timeless, ethereal imagery for our clients.",
    date: "Dec 15, 2025",
    category: "Technique",
    img: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1000",
    slug: "natural-light-editorial"
  },
  {
    title: "Behind the Scenes: A Royal Wedding in Jaipur",
    excerpt: "Take a journey with us through the grand palaces and intimate moments of a three-day celebration.",
    date: "Nov 28, 2025",
    category: "Story",
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000",
    slug: "jaipur-royal-wedding"
  },
  {
    title: "Minimalism in Commercial Branding",
    excerpt: "Why less is more when it comes to creating high-impact visual identities for modern brands.",
    date: "Nov 10, 2025",
    category: "Insight",
    img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1000",
    slug: "minimalism-branding"
  }
];

export default function BlogPage() {
  return (
    <div className="pt-40 pb-32">
      <Container>
        <div className="max-w-3xl mb-24">
          <h1 className="text-5xl md:text-7xl font-serif mb-8 italic">The Journal</h1>
          <p className="text-xl text-gray-400 leading-relaxed">
            Stories from the studio, behind-the-scenes insights, and our philosophy on visual storytelling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {posts.map((post, i) => (
            <motion.article 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="aspect-[16/10] overflow-hidden bg-zinc-900 mb-8">
                  <img 
                    src={post.img} 
                    alt={post.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">
                    <span>{post.date}</span>
                    <span className="w-1 h-1 bg-white/20 rounded-full" />
                    <span className="text-white/60">{post.category}</span>
                  </div>
                  <h2 className="text-2xl font-serif italic group-hover:text-gray-300 transition-colors leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </Container>
    </div>
  );
}
