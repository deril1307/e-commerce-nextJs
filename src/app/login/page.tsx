"use client";

import { login } from "@/app/actions/auth";
import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import SuccessModal from "@/components/SuccessModal";

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(login, null);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if ((state as any)?.success) {
      setShowSuccess(true);
      const timer = setTimeout(() => {
        window.location.href = "/";
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [state]);

  return (
    <div className="max-w-md mx-auto mt-12 mb-12">
      <SuccessModal isOpen={showSuccess} message={(state as any)?.message || "Login berhasil!"} />

      <div className="bg-card border border-border rounded-xl p-8 shadow-xl">
        <h2 className="text-2xl font-bold mb-6 text-foreground text-center">Selamat Datang Kembali</h2>

        {state?.error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-6 text-sm font-medium">
            {state.error}
          </div>
        )}

        <form action={formAction} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-1">
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              required
              className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              placeholder="Masukkan username"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
              className="w-full bg-background border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-primary hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-2.5 px-4 rounded-lg transition-colors shadow-lg shadow-primary/20 mt-6 text-lg flex items-center justify-center gap-2"
          >
            {isPending ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Memproses...
              </>
            ) : "Masuk"}
          </button>
        </form>
        <div className="mt-6 text-center text-sm text-gray-400">
          Belum punya akun?{" "}
          <Link href="/register" className="text-primary hover:underline font-medium">
            Daftar sekarang
          </Link>
        </div>
      </div>
    </div>
  );
}
