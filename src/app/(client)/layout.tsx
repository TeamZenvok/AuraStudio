"use client";

import { RoleGuard } from "@/components/auth/RoleGuard";
import { useAuth } from "@/context/AuthContext";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard", href: "/portal" },
  { label: "My Shoots", href: "/portal/shoots" },
  { label: "Galleries", href: "/portal/galleries" },
  { label: "Invoices", href: "/portal/invoices" },
  { label: "Contracts", href: "/portal/contracts" },
];

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { profile } = useAuth();

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <RoleGuard allowedRoles={["client", "admin"]}>
      <div className="flex min-h-screen bg-white text-black">
        {/* Sidebar */}
        <aside className="w-64 border-r border-black/5 flex flex-col bg-[#f9f9f9]">
          <div className="p-8">
            <h1 className="text-xl font-serif italic tracking-wider">Client Portal</h1>
          </div>

          <nav className="flex-1 px-4 space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-4 py-3 rounded text-sm transition-all ${
                    isActive
                      ? "bg-black text-white font-medium"
                      : "text-black/60 hover:text-black hover:bg-black/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-black/5">
            <div className="px-4 py-3 mb-4">
              <p className="text-[10px] text-black/40 uppercase tracking-widest">Client Account</p>
              <p className="text-sm font-medium truncate">{profile?.displayName || profile?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="w-full px-4 py-3 text-sm text-left text-red-600 hover:bg-red-50 rounded transition-colors"
            >
              Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-10 overflow-auto bg-white">
          <div className="max-w-5xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </RoleGuard>
  );
}
