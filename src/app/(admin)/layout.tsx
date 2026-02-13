"use client";

import { RoleGuard } from "@/components/auth/RoleGuard";
import { useAuth } from "@/context/AuthContext";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Dashboard", href: "/admin" },
  { label: "Leads", href: "/admin/leads" },
  { label: "Bookings", href: "/admin/bookings" },
  { label: "Galleries", href: "/admin/galleries" },
  { label: "Packages", href: "/admin/packages" },
  { label: "Blog", href: "/admin/blog" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { profile } = useAuth();

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <RoleGuard allowedRoles={["admin"]}>
      <div className="flex min-h-screen bg-[#0a0a0a] text-white">
        {/* Sidebar */}
        <aside className="w-64 border-r border-white/10 flex flex-col">
          <div className="p-8">
            <h1 className="text-xl font-serif italic tracking-wider uppercase">Studio Admin</h1>
          </div>

          <nav className="flex-1 px-4 space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block px-4 py-3 rounded text-sm transition-colors ${
                    isActive
                      ? "bg-white text-black font-medium"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-white/10">
            <div className="px-4 py-3 mb-4">
              <p className="text-xs text-white/40 uppercase tracking-widest">Signed in as</p>
              <p className="text-sm font-medium truncate">{profile?.displayName || profile?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="w-full px-4 py-3 text-sm text-left text-red-400 hover:bg-red-400/10 rounded transition-colors"
            >
              Sign Out
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-10 overflow-auto">
          {children}
        </main>
      </div>
    </RoleGuard>
  );
}
