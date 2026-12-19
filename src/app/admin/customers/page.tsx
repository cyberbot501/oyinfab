"use client";

import { Badge } from "@/components/ui/Badge";
import { DataTable, type DataColumn } from "@/components/ui/DataTable";
import { useAuth } from "@/hooks/useAuth";
import type { User } from "@/types";
import { formatCurrencyExact, formatShortDate } from "@/utils/format";

export default function AdminCustomersPage() {
  const { users } = useAuth();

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

      <DataTable data={users} columns={columns} rowKey={(u) => u.id} />
    </div>
  );
}
