import { Suspense, type ReactNode } from "react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export const instant = false;

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <ProtectedRoute requiredRole="admin">
      <div className="flex min-h-screen flex-col bg-[#f7f3ee] lg:flex-row">
        <Suspense fallback={null}>
          <AdminSidebar />
        </Suspense>
        <div className="flex flex-1 flex-col">
          <Suspense fallback={null}>
            <AdminTopbar />
          </Suspense>
          <Suspense
            fallback={
              <div className="p-8 font-mono text-xs text-[#302b27]">
                Loading console...
              </div>
            }
          >
            <div className="flex-1 p-6 lg:p-8">{children}</div>
          </Suspense>
        </div>
      </div>
    </ProtectedRoute>
  );
}
