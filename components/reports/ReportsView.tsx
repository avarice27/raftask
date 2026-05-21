"use client";

import { useMemo } from "react";
import type { ClientItem, IncomeRow } from "@/types";
import { moneyToNumber } from "@/lib/ui-utils";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { WorkspacePanel } from "@/components/ui/WorkspacePanel";

export function ReportsView({ clients, incomeRows }: { clients: ClientItem[]; incomeRows: IncomeRow[] }) {
  const monthlyValues = useMemo(() => {
    const seed = [680, 920, 780, 1080, 1340, 1180, 1520];
    const current = incomeRows.reduce((sum, row) => sum + moneyToNumber(row.net), 0);
    return [...seed, current || 1];
  }, [incomeRows]);

  return (
    <div className="space-y-5">
      <SectionHeader eyebrow="Reports" title="Freelance performance at a glance" />
      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <WorkspacePanel title="Monthly income">
          <MonthlyIncomeChart values={monthlyValues} />
        </WorkspacePanel>
        <WorkspacePanel title="Client revenue">
          <ClientRevenueChart clients={clients} />
        </WorkspacePanel>
      </div>
    </div>
  );
}

function MonthlyIncomeChart({ values }: { values: number[] }) {
  const labels = ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"];
  const max = Math.max(...values, 1);
  const points = values
    .map((value, index) => {
      const x = 18 + index * (264 / Math.max(values.length - 1, 1));
      const y = 172 - (value / max) * 132;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="rounded-2xl border border-line bg-paper p-4">
      <svg viewBox="0 0 310 210" role="img" aria-label="Monthly income line chart" className="h-72 w-full">
        <defs>
          <linearGradient id="incomeFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#087f7a" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#087f7a" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {[40, 73, 106, 139, 172].map((y) => (
          <line key={y} x1="18" x2="292" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.12" />
        ))}
        <polygon points={`18,172 ${points} 292,172`} fill="url(#incomeFill)" />
        <polyline points={points} fill="none" stroke="#087f7a" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5" />
        {values.map((value, index) => {
          const x = 18 + index * (264 / Math.max(values.length - 1, 1));
          const y = 172 - (value / max) * 132;
          return <circle key={index} cx={x} cy={y} r="5" fill="#f8f7f4" stroke="#087f7a" strokeWidth="3" />;
        })}
        {labels.map((label, index) => (
          <text key={label} x={18 + index * (264 / Math.max(labels.length - 1, 1))} y="202" textAnchor="middle" className="fill-current text-[10px] text-muted">
            {label}
          </text>
        ))}
      </svg>
    </div>
  );
}

function ClientRevenueChart({ clients }: { clients: ClientItem[] }) {
  const values = clients.slice(0, 4).map((client) => moneyToNumber(client.value));
  const total = values.reduce((sum, value) => sum + value, 0) || 1;
  let offset = 0;

  return (
    <div className="grid gap-5 md:grid-cols-[170px_1fr]">
      <svg viewBox="0 0 120 120" role="img" aria-label="Client revenue donut chart" className="mx-auto h-40 w-40 -rotate-90">
        <circle cx="60" cy="60" r="42" fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="18" />
        {values.map((value, index) => {
          const length = (value / total) * 263.89;
          const dash = `${length} ${263.89 - length}`;
          const strokeDashoffset = -offset;
          offset += length;
          return (
            <circle
              key={index}
              cx="60"
              cy="60"
              r="42"
              fill="none"
              stroke={["#087f7a", "#c4822e", "#b04452", "#15171a"][index]}
              strokeDasharray={dash}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              strokeWidth="18"
            />
          );
        })}
      </svg>
      <div className="space-y-4">
        {clients.slice(0, 4).map((client, index) => (
          <div key={client.name}>
            <div className="mb-1 flex justify-between text-sm">
              <span>{client.name}</span>
              <span className="font-medium">{client.value}</span>
            </div>
            <div className="h-2 rounded-full bg-ink/8">
              <div
                className="h-2 rounded-full"
                style={{
                  width: `${Math.max(8, (moneyToNumber(client.value) / total) * 100)}%`,
                  backgroundColor: ["#087f7a", "#c4822e", "#b04452", "#15171a"][index]
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
