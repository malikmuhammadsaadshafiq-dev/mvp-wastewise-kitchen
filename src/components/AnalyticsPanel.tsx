"use client";

import { TrendingUp, DollarSign, AlertCircle, Calendar } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface AnalyticsPanelProps {
  totalWasteCost: number;
  monthlyBudget: number;
  wasteLogsCount: number;
  topWastedCategory: string;
}

export function AnalyticsPanel({ totalWasteCost, monthlyBudget, wasteLogsCount, topWastedCategory }: AnalyticsPanelProps) {
  const percentageUsed = (totalWasteCost / monthlyBudget) * 100;
  const isOverBudget = percentageUsed > 100;

  return (
    <div className="bg-[#141414] rounded-[20px] border border-white/[0.08] p-6 h-full flex flex-col">
      <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
        <TrendingUp className="w-5 h-5 text-[#a78bfa]" />
        Cost Impact Analysis
      </h3>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white/5 rounded-xl p-4 border border-white/[0.05]">
          <div className="text-sm text-gray-400 mb-1 flex items-center gap-1">
            <DollarSign className="w-3 h-3" /> Monthly Budget
          </div>
          <div className="text-2xl font-bold">{formatCurrency(monthlyBudget)}</div>
        </div>
        <div className="bg-white/5 rounded-xl p-4 border border-white/[0.05]">
          <div className="text-sm text-gray-400 mb-1 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> Waste Cost
          </div>
          <div className={`text-2xl font-bold ${isOverBudget ? "text-red-400" : "text-amber-400"}`}>
            {formatCurrency(totalWasteCost)}
          </div>
        </div>
      </div>

      <div className="mb-6">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-400">Budget Utilization</span>
          <span className={isOverBudget ? "text-red-400" : "text-white"}>{percentageUsed.toFixed(1)}%</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-500 ${isOverBudget ? "bg-red-500" : "bg-[#a78bfa]"}`}
            style={{ width: `${Math.min(percentageUsed, 100)}%` }}
          />
        </div>
        {isOverBudget && (
          <p className="text-xs text-red-400 mt-2 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            Exceeded monthly waste budget by {formatCurrency(totalWasteCost - monthlyBudget)}
          </p>
        )}
      </div>

      <div className="space-y-3 mt-auto">
        <div className="flex items-center justify-between py-2 border-b border-white/5">
          <span className="text-sm text-gray-400 flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Total Logs
          </span>
          <span className="font-semibold">{wasteLogsCount} entries</span>
        </div>
        <div className="flex items-center justify-between py-2">
          <span className="text-sm text-gray-400">Top Waste Category</span>
          <span className="bg-[#a78bfa]/20 text-[#a78bfa] px-3 py-1 rounded-full text-sm font-medium">
            {topWastedCategory}
          </span>
        </div>
      </div>
    </div>
  );
}