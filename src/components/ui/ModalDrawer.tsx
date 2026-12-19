"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

export interface ModalDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  mode?: "modal" | "drawer";
  children: ReactNode;
}

export function ModalDrawer({
  open,
  onClose,
  title,
  subtitle,
  mode = "modal",
  children,
}: ModalDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#24211e]/40 backdrop-blur-xs"
          />

          {mode === "drawer" ? (
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 right-0 z-10 flex w-full max-w-md flex-col border-l border-[#bd6f4d]/40 bg-white shadow-2xl"
            >
              <div className="flex items-start justify-between border-b border-[#e8e1d9] px-5 py-4">
                <div>
                  <h3 className="font-heading text-lg font-extrabold text-[#24211e]">
                    {title}
                  </h3>
                  {subtitle && (
                    <p className="mt-0.5 text-xs text-[#756d65]">{subtitle}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close panel"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#e8e1d9] text-[#24211e] hover:border-[#302b27]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">{children}</div>
            </motion.aside>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 mx-4 w-full max-w-lg overflow-hidden rounded-2xl border border-[#bd6f4d]/50 bg-white shadow-2xl"
            >
              <div className="flex items-start justify-between border-b border-[#e8e1d9] px-6 py-4">
                <div>
                  <h3 className="font-heading text-lg font-extrabold text-[#24211e]">
                    {title}
                  </h3>
                  {subtitle && (
                    <p className="mt-0.5 text-xs text-[#756d65]">{subtitle}</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#e8e1d9] text-[#24211e] hover:border-[#302b27]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-[78vh] overflow-y-auto p-6">{children}</div>
            </motion.div>
          )}
        </div>
      )}
    </AnimatePresence>
  );
}
