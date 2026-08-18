"use client";

import { logout } from "@/app/actions/auth";
import { useActionState, useEffect, useState } from "react";
import SuccessModal from "@/components/SuccessModal";
import { useRouter } from "next/navigation";

export default function LogoutButton({ className, variant = "default" }: { className?: string, variant?: "default" | "navbar" }) {
  const [state, formAction, isPending] = useActionState(logout, null);
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (state?.success) {
      setShowModal(true);
      const timer = setTimeout(() => {
        setShowModal(false);
        router.push("/");
        router.refresh();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [state, router]);

  const buttonClass = variant === "navbar" 
    ? "text-sm font-bold text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-md transition-colors disabled:opacity-50"
    : "inline-flex items-center justify-center gap-2 bg-red-50/80 hover:bg-red-600 text-red-600 hover:text-white border border-red-200/80 hover:border-red-600 font-semibold py-2.5 px-6 rounded-xl text-sm transition-all shadow-2xs cursor-pointer disabled:opacity-50";

  return (
    <>
      <form action={formAction} className={className}>
        <button 
          type="submit" 
          disabled={isPending}
          className={buttonClass}
          onClick={(e) => {
            if (!window.confirm("Yakin ingin keluar dari akun?")) {
              e.preventDefault();
            }
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          {isPending ? "Keluar..." : "Keluar dari Akun"}
        </button>
      </form>
      
      <SuccessModal isOpen={showModal} message={state?.message || "Berhasil keluar!"} />
    </>
  );
}
