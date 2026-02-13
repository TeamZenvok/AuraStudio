import Link from "next/link";
import { Camera, Instagram, Twitter, Facebook } from "lucide-react";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="bg-luxury-black border-t border-white/5 py-20 mt-20">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <Camera className="w-8 h-8 text-white" />
              <span className="font-serif text-2xl uppercase">Aura Studio</span>
            </Link>
            <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
              Capturing the essence of moments with cinematic precision. We don't just take photos; we tell your story through an editorial lens.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="p-2 border border-white/10 hover:border-white transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 border border-white/10 hover:border-white transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
              <Link href="#" className="p-2 border border-white/10 hover:border-white transition-colors">
                <Facebook className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-8">Navigation</h4>
            <ul className="space-y-4">
              {["Portfolio", "Services", "About", "Journal", "Contact"].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase()}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold mb-8">Connect</h4>
            <ul className="space-y-4">
              <li className="text-sm text-gray-400">hello@aurastudio.com</li>
              <li className="text-sm text-gray-400">+91 98765 43210</li>
              <li className="text-sm text-gray-400">Mumbai, Maharashtra</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-xs text-gray-500 uppercase tracking-widest">
            © {new Date().getFullYear()} Aura Studio. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-xs text-gray-500 hover:text-white uppercase tracking-widest">Privacy Policy</Link>
            <Link href="#" className="text-xs text-gray-500 hover:text-white uppercase tracking-widest">Terms of Service</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
