"use client";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, ...props }: InputProps) {
  return (
    <div className="w-full space-y-2">
      {label && (
        <label className="text-xs uppercase tracking-widest text-gray-400 font-medium">
          {label}
        </label>
      )}
      <input
        className={cn(
          "w-full bg-luxury-gray border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors placeholder:text-gray-600",
          error && "border-red-500/50",
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-500/80 uppercase tracking-tight">{error}</p>}
    </div>
  );
}

export function TextArea({ label, error, className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string }) {
  return (
    <div className="w-full space-y-2">
      {label && (
        <label className="text-xs uppercase tracking-widest text-gray-400 font-medium">
          {label}
        </label>
      )}
      <textarea
        className={cn(
          "w-full bg-luxury-gray border border-white/10 px-4 py-3 text-white focus:outline-none focus:border-white/30 transition-colors placeholder:text-gray-600 min-h-[120px]",
          error && "border-red-500/50",
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-500/80 uppercase tracking-tight">{error}</p>}
    </div>
  );
}
