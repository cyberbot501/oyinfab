"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { DataTable, type DataColumn } from "@/components/ui/DataTable";
import { useAuth } from "@/hooks/useAuth";
import type { User } from "@/types";
import { formatCurrencyExact, formatShortDate } from "@/utils/format";

export default function AdminCustomersPage() {
  const { users, loadUsers } = useAuth();
  const [error, setError] = useState("");

  useEffect(() => {
    void loadUsers().catch((reason: unknown) => setError(reason instanceof Error ? reason.message : "Could not load customers."));
  }, [loadUsers]);

  const columns: DataColumn<User>[] = [
    {
      key: "name",
      header: "Member",
      render: (row) => (
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#302b27] font-mono text-xs font-bold text-[#f4efe8]">
            {row.avatarInitials}
          </span>
          <div>
            <p className="font-semibold text-[#24211e]">{row.name}</p>
            <p className="text-xs text-[#756d65]">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      header: "Role",
      render: (row) => (
        <Badge tone={row.role === "admin" ? "gold" : "blue"}>
          {row.role.toUpperCase()}
        </Badge>
      ),
    },
    {
      key: "joined",
      header: "Joined",
      render: (row) => (
        <span className="font-mono text-xs text-[#756d65]">
          {formatShortDate(row.joinedAt)}
        </span>
      ),
    },
    {
      key: "wallet",
      header: "Wallet Balance",
      align: "right",
      render: (row) => (
        <span className="font-mono font-bold">
          {formatCurrencyExact(row.walletBalance)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-[#24211e]">
          Registered Customers
        </h1>
        <p className="text-sm text-[#756d65]">
          Overview of Oyinfab member accounts, roles, and wallet balances.
        </p>
      </div>

      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <DataTable data={users} columns={columns} rowKey={(u) => u.id} />
    </div>
  );
}
