"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Camera } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);
      setError("");
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        // Fetch user role
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const userData = docSnap.data();
          if (userData.role === "admin") {
            router.push("/admin");
          } else {
            router.push("/portal");
          }
        } else {
          // Default to portal if no profile found
          router.push("/portal");
        }
      } catch (err: any) {
        setError(err.message || "Failed to sign in");
      } finally {
        setLoading(false);
      }
    };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-black px-6">
      <Link href="/" className="mb-12 flex items-center gap-2 group">
        <Camera className="w-10 h-10 text-white" />
        <span className="font-serif text-3xl uppercase tracking-tighter">Aura</span>
      </Link>

      <div className="w-full max-w-md bg-luxury-gray p-8 md:p-12 border border-white/5">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-serif italic mb-2">Welcome Back</h1>
          <p className="text-gray-500 text-sm uppercase tracking-widest">Client & Admin Portal</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <Input 
            label="Email Address" 
            type="email" 
            placeholder="email@example.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input 
            label="Password" 
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          {error && <p className="text-xs text-red-500 uppercase tracking-tight text-center">{error}</p>}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Verifying..." : "Sign In"}
          </Button>
        </form>

        <div className="mt-10 pt-10 border-t border-white/5 text-center">
          <p className="text-gray-500 text-xs uppercase tracking-widest mb-4">Need access?</p>
          <Link href="/contact" className="text-white text-xs uppercase tracking-[0.2em] border-b border-white/20 pb-1 hover:border-white transition-colors">
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  );
}
