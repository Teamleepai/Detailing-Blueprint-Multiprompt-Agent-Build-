"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getSheets, analyzeFragrances, FragranceAnalysis } from "@/lib/types";

export default function AnalysisPage() {
  const [analysis, setAnalysis] = useState<FragranceAnalysis[]>([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "price" | "savings">("name");
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    const sheets = getSheets();
    setAnalysis(analyzeFragrances(sheets));
  }, []);

  const filtered = analysis
    .filter(a => a.fragranceName.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "price") return a.cheapestPrice - b.cheapestPrice;
      if (sortBy === "savings") return b.savingsVsAvg - a.savingsVsAvg;
      return a.fragranceName.localeCompare(b.fragranceName);
    });

  function exportCSV() {
    const rows = [["Fragrance", "Cheapest Supplier", "Price (£/kg)", "Savings vs Avg", "# Suppliers"]];
    filtered.forEach(a => {
      rows.push([
        a.fragranceName,
        a.cheapestSupplier,
        a.cheapestPrice.toFixed(2),
        `${a.savingsVsAvg.toFixed(1)}%`,
        String(a.entries.length),
      ]);
    });
    const csv = rows.map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "fragrance-price-analysis.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  if (analysis.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="text-5xl mb-4">📊</div>
        <h2 className="text-lg font-semibold text-white mb-2">No Analysis Available</h2>
        <p className="text-sm mb-6" style={{color: "rgba(240,240,245,0.4)"}}>
          Upload supplier sheets first to compare prices
        </p>
        <Link href="/dashboard/upload"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm hover:opacity-90"
          style={{background: "linear-gradient(135deg, #c9a96e 0%, #f0d5a0 50%, #b8860b 100%)", color: "#0a0a0f"}}>
          Upload Data
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-bold text-white">Price Analysis</h1>
          <p className="text-sm mt-1" style={{color: "rgba(240,240,245,0.45)"}}>
            {analysis.length} fragrances compared across {new Set(analysis.flatMap(a => a.entries.map(e => e.supplier))).size} suppliers
          </p>
        </div>
        <button onClick={exportCSV}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all hover:opacity-80"
          style={{background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(240,240,245,0.7)"}}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Export CSV
        </button>
      </div>

      {/* Controls */}
      <div className="flex gap-3 flex-wrap">
        <div className="flex-1 min-w-48 relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(240,240,245,0.3)" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search fragrance..."
            className="w-full rounded-xl pl-9 pr-4 py-2.5 text-sm focus:outline-none"
            style={{background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "#f0f0f5"}}
          />
        </div>
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value as typeof sortBy)}
          className="rounded-xl px-4 py-2.5 text-sm focus:outline-none cursor-pointer"
          style={{background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(240,240,245,0.7)"}}>
          <option value="name">Sort: A–Z</option>
          <option value="price">Sort: Cheapest First</option>
          <option value="savings">Sort: Best Savings</option>
        </select>
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={{background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)"}}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{borderBottom: "1px solid rgba(255,255,255,0.06)"}}>
                <th className="px-5 py-4 text-left text-xs font-medium uppercase tracking-wider" style={{color: "rgba(240,240,245,0.4)"}}>Fragrance</th>
                <th className="px-5 py-4 text-left text-xs font-medium uppercase tracking-wider" style={{color: "rgba(240,240,245,0.4)"}}>Best Supplier</th>
                <th className="px-5 py-4 text-left text-xs font-medium uppercase tracking-wider" style={{color: "rgba(240,240,245,0.4)"}}>Cheapest Price</th>
                <th className="px-5 py-4 text-left text-xs font-medium uppercase tracking-wider" style={{color: "rgba(240,240,245,0.4)"}}>vs Avg</th>
                <th className="px-5 py-4 text-left text-xs font-medium uppercase tracking-wider" style={{color: "rgba(240,240,245,0.4)"}}>Suppliers</th>
                <th className="px-5 py-4 text-left text-xs font-medium uppercase tracking-wider" style={{color: "rgba(240,240,245,0.4)"}}></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <>
                  <tr
                    key={a.fragranceName}
                    className="cursor-pointer transition-colors hover:bg-white/[0.02]"
                    style={{borderBottom: "1px solid rgba(255,255,255,0.04)"}}
                    onClick={() => setExpanded(expanded === a.fragranceName ? null : a.fragranceName)}
                  >
                    <td className="px-5 py-4 font-medium text-white">{a.fragranceName}</td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full"
                        style={{background: "rgba(201,169,110,0.1)", color: "#c9a96e", border: "1px solid rgba(201,169,110,0.2)"}}>
                        ⭐ {a.cheapestSupplier}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-bold" style={{color: "#34d399"}}>£{a.cheapestPrice.toFixed(2)}/kg</td>
                    <td className="px-5 py-4">
                      {a.savingsVsAvg > 0 ? (
                        <span className="text-xs px-2 py-0.5 rounded-full" style={{background: "rgba(52,211,153,0.1)", color: "#34d399"}}>
                          -{a.savingsVsAvg.toFixed(1)}% cheaper
                        </span>
                      ) : (
                        <span className="text-xs" style={{color: "rgba(240,240,245,0.3)"}}>Only source</span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-center">
                      <span className="inline-block w-7 h-7 rounded-full text-xs font-bold leading-7 text-center"
                        style={{background: "rgba(255,255,255,0.06)", color: "rgba(240,240,245,0.6)"}}>
                        {a.entries.length}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(240,240,245,0.3)" strokeWidth="2"
                        className="transition-transform" style={{transform: expanded === a.fragranceName ? "rotate(180deg)" : ""}}>
                        <polyline points="6 9 12 15 18 9"/>
                      </svg>
                    </td>
                  </tr>
                  {expanded === a.fragranceName && (
                    <tr key={`${a.fragranceName}-exp`} style={{background: "rgba(0,0,0,0.2)"}}>
                      <td colSpan={6} className="px-5 py-4">
                        <div className="space-y-2">
                          <p className="text-xs font-medium mb-3" style={{color: "rgba(240,240,245,0.4)"}}>All supplier prices for {a.fragranceName}:</p>
                          {a.entries.map((e, i) => (
                            <div key={e.supplier} className="flex items-center gap-4 py-2.5 px-4 rounded-xl"
                              style={{
                                background: i === 0 ? "rgba(52,211,153,0.05)" : "rgba(255,255,255,0.02)",
                                border: `1px solid ${i === 0 ? "rgba(52,211,153,0.15)" : "rgba(255,255,255,0.04)"}`,
                              }}>
                              {i === 0 && <span className="text-xs" style={{color: "#34d399"}}>✓ BEST</span>}
                              <span className="flex-1 text-sm font-medium" style={{color: i === 0 ? "#fff" : "rgba(240,240,245,0.6)"}}>{e.supplier}</span>
                              <span className="font-bold" style={{color: i === 0 ? "#34d399" : "rgba(240,240,245,0.6)"}}>
                                £{e.pricePerKg.toFixed(2)}/{e.unit}
                              </span>
                              {i > 0 && (
                                <span className="text-xs" style={{color: "rgba(239,68,68,0.7)"}}>
                                  +£{(e.pricePerKg - a.cheapestPrice).toFixed(2)} more
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12" style={{color: "rgba(240,240,245,0.35)"}}>No fragrances match your search.</div>
        )}
      </div>
    </div>
  );
}
