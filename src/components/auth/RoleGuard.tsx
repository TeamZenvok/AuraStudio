"use client";

import { useAuth } from "@/context/AuthContext";
import { UserRole } from "@/types";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface RoleGuardProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
  redirectTo?: string;
}

export function RoleGuard({ children, allowedRoles, redirectTo = "/login" }: RoleGuardProps) {
  const { user, role, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push(redirectTo);
      } else if (!allowedRoles.includes(role)) {
        // Redirect to their own dashboard if they have the wrong role
        if (role === 'admin') router.push('/admin');
        else if (role === 'client') router.push('/portal');
        else router.push('/');
      }
    }
  }, [user, role, loading, router, allowedRoles, redirectTo]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        <div className="animate-pulse font-serif italic text-2xl">Loading...</div>
      </div>
    );
  }

  if (!user || !allowedRoles.includes(role)) {
    return null;
  }

  return <>{children}</>;
}
