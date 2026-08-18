"use client";

import React, { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";

export default function ConfirmButton({
  children,
  confirmMessage,
  className,
  title,
}: {
  children: React.ReactNode;
  confirmMessage: string;
  className?: string;
  title?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isRendered, setIsRendered] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      setIsRendered(true);
    } else {
      const timer = setTimeout(() => setIsRendered(false), 200);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen(true);
  };

  const handleConfirm = () => {
    setIsOpen(false);
    // Request submit safely
    const form = buttonRef.current?.form || buttonRef.current?.closest('form');
    if (form) {
      try {
        if (typeof form.requestSubmit === 'function') {
          form.requestSubmit();
        } else {
          form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
        }
      } catch (e) {
        console.error("Submit error", e);
        // Ultimate fallback
        form.submit();
      }
    }
  };

  return (
    <>
      <button ref={buttonRef} type="button" className={className} title={title} onClick={handleClick}>
        {children}
      </button>

      {isRendered && typeof document !== 'undefined' && createPortal(
        <div className={`fixed inset-0 z-[9999] flex items-center justify-center p-4 transition-opacity duration-200 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
          {/* Backdrop */}
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsOpen(false)}></div>

          {/* Modal content */}
          <div className={`relative bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden transition-all duration-200 ${isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-4'}`}>
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-amber-100 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Konfirmasi</h3>
              <p className="text-slate-500 font-medium">{confirmMessage}</p>
            </div>
            <div className="bg-slate-50 px-6 py-4 flex gap-3 justify-end border-t border-slate-100">
              <button type="button" onClick={() => setIsOpen(false)} className="px-5 py-2.5 font-bold text-slate-600 hover:bg-slate-200 rounded-xl transition-colors text-sm">
                Batal
              </button>
              <button type="button" onClick={handleConfirm} className="px-5 py-2.5 font-bold text-white bg-[#1877F2] hover:bg-blue-700 rounded-xl transition-colors text-sm shadow-sm">
                Ya, Lanjutkan
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
