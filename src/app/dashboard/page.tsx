"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getSheets, analyzeFragrances, UploadedSheet, FragranceAnalysis } from "@/lib/types";

export default function DashboardPage() {
  const [sheets, setSheets] = useState<UploadedSheet[]>([]);
  const [analysis, setAnalysis] = useState<FragranceAnalysis[]>([]);

  useEffect(() => {
    const s = getSheets();
    setSheets(s);
    setAnalysis(analyzeFragrances(s));
  }, []);

  const totalFragrances = analysis.length;
  const totalSuppliers = new Set(sheets.map(s => s.supplier)).size;
  const avgSavings = analysis.length > 0
    ? (analysis.reduce((sum, a) => sum + a.savingsVsAvg, 0) / analysis.length).toFixed(1)
    : "0";
  const topDeals = analysis.filter(a => a.savingsVsAvg > 10).length;

  const stats = [
    { label: "Fragrances Tracked", value: totalFragrances, icon: "🌸", color: "#c9a96e" },
    { label: "Suppliers Loaded", value: totalSuppliers, icon: "🏭", color: "#818cf8" },
    { label: "Avg Savings vs Mean", value: `${avgSavings}%`, icon: "💰", color: "#34d399" },
    { label: "Great Deals Found", value: topDeals, icon: "⭐", color: "#f472b6" },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-white">Overview</h1>
        <p className="text-sm mt-1" style={{color: "rgba(240,240,245,0.45)"}}>
          Fragrance price intelligence at a glance
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="rounded-2xl p-5"
            style={{background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)"}}>
            <div className="text-2xl mb-3">{s.icon}</div>
            <div className="text-2xl font-bold" style={{color: s.color}}>{s.value}</div>
            <div className="text-xs mt-1" style={{color: "rgba(240,240,245,0.45)"}}>{s.label}</div>
          </div>
        ))}
      </div>

      {sheets.length === 0 ? (
        <div className="rounded-2xl p-12 text-center" style={{background: "rgba(255,255,255,0.02)", border: "1px dashed rgba(201,169,110,0.2)"}}>
          <div className="text-5xl mb-4">📊</div>
          <h2 className="text-lg font-semibold text-white mb-2">No Data Yet</h2>
          <p className="text-sm mb-6" style={{color: "rgba(240,240,245,0.4)"}}>
            Upload your supplier Excel sheets to start comparing prices
          </p>
          <Link href="/dashboard/upload"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-90"
            style={{background: "linear-gradient(135deg, #c9a96e 0%, #f0d5a0 50%, #b8860b 100%)", color: "#0a0a0f"}}>
            Upload Your First Sheet
          </Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Top cheapest deals */}
          <div className="rounded-2xl p-6" style={{background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)"}}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-white">Top Cheapest Fragrances</h2>
              <Link href="/dashboard/analysis" className="text-xs" style={{color: "#c9a96e"}}>View all →</Link>
            </div>
            <div className="space-y-3">
              {analysis.slice(0, 5).map(a => (
                <div key={a.fragranceName} className="flex items-center justify-between py-3 px-4 rounded-xl"
                  style={{background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)"}}>
                  <div>
                    <div className="text-sm font-medium text-white">{a.fragranceName}</div>
                    <div className="text-xs mt-0.5" style={{color: "rgba(240,240,245,0.4)"}}>{a.cheapestSupplier}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold" style={{color: "#34d399"}}>£{a.cheapestPrice.toFixed(2)}/kg</div>
                    {a.savingsVsAvg > 0 && (
                      <div className="text-xs" style={{color: "rgba(52,211,153,0.6)"}}>-{a.savingsVsAvg.toFixed(0)}% vs avg</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent uploads */}
          <div className="rounded-2xl p-6" style={{background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)"}}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-white">Recent Uploads</h2>
              <Link href="/dashboard/upload" className="text-xs" style={{color: "#c9a96e"}}>Upload more →</Link>
            </div>
            <div className="space-y-3">
              {sheets.slice(-5).reverse().map(sheet => (
                <div key={sheet.id} className="flex items-center gap-3 py-3 px-4 rounded-xl"
                  style={{background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)"}}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{background: "rgba(201,169,110,0.1)"}}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="2">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-white truncate">{sheet.fileName}</div>
                    <div className="text-xs" style={{color: "rgba(240,240,245,0.4)"}}>
                      {sheet.supplier} · {sheet.entries.length} fragrances
                    </div>
                  </div>
                  <div className="text-xs" style={{color: "rgba(240,240,245,0.3)"}}>
                    {new Date(sheet.uploadedAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
