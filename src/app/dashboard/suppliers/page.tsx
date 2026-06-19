"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getSheets, saveSheets, UploadedSheet } from "@/lib/types";

export default function SuppliersPage() {
  const [sheets, setSheets] = useState<UploadedSheet[]>([]);

  useEffect(() => {
    setSheets(getSheets());
  }, []);

  function deleteSheet(id: string) {
    if (!confirm("Delete this sheet?")) return;
    const updated = sheets.filter(s => s.id !== id);
    saveSheets(updated);
    setSheets(updated);
  }

  const supplierGroups = sheets.reduce<Record<string, UploadedSheet[]>>((acc, sheet) => {
    if (!acc[sheet.supplier]) acc[sheet.supplier] = [];
    acc[sheet.supplier].push(sheet);
    return acc;
  }, {});

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Suppliers</h1>
          <p className="text-sm mt-1" style={{color: "rgba(240,240,245,0.45)"}}>
            {Object.keys(supplierGroups).length} suppliers · {sheets.length} sheets loaded
          </p>
        </div>
        <Link href="/dashboard/upload"
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold hover:opacity-90 transition-all"
          style={{background: "linear-gradient(135deg, #c9a96e 0%, #f0d5a0 50%, #b8860b 100%)", color: "#0a0a0f"}}>
          + Add Supplier
        </Link>
      </div>

      {Object.keys(supplierGroups).length === 0 ? (
        <div className="rounded-2xl p-12 text-center" style={{background: "rgba(255,255,255,0.02)", border: "1px dashed rgba(201,169,110,0.2)"}}>
          <div className="text-5xl mb-4">🏭</div>
          <h2 className="text-lg font-semibold text-white mb-2">No Suppliers Yet</h2>
          <p className="text-sm mb-6" style={{color: "rgba(240,240,245,0.4)"}}>Upload Excel sheets to add suppliers</p>
          <Link href="/dashboard/upload"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm hover:opacity-90"
            style={{background: "linear-gradient(135deg, #c9a96e 0%, #f0d5a0 50%, #b8860b 100%)", color: "#0a0a0f"}}>
            Upload First Sheet
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {Object.entries(supplierGroups).map(([supplier, supplierSheets]) => {
            const totalFragrances = supplierSheets.reduce((s, sh) => s + sh.entries.length, 0);
            const avgPrice = supplierSheets.flatMap(s => s.entries).reduce((s, e, _, arr) => s + e.pricePerKg / arr.length, 0);

            return (
              <div key={supplier} className="rounded-2xl overflow-hidden" style={{background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)"}}>
                <div className="flex items-center gap-4 px-6 py-5" style={{borderBottom: "1px solid rgba(255,255,255,0.06)"}}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
                    style={{background: "linear-gradient(135deg, rgba(201,169,110,0.2), rgba(240,213,160,0.1))", color: "#c9a96e", border: "1px solid rgba(201,169,110,0.2)"}}>
                    {supplier[0]?.toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-white">{supplier}</div>
                    <div className="text-xs mt-0.5" style={{color: "rgba(240,240,245,0.4)"}}>
                      {totalFragrances} fragrances · Avg £{avgPrice.toFixed(2)}/kg
                    </div>
                  </div>
                  <div className="text-xs px-2.5 py-1 rounded-full"
                    style={{background: "rgba(201,169,110,0.1)", color: "#c9a96e", border: "1px solid rgba(201,169,110,0.15)"}}>
                    {supplierSheets.length} {supplierSheets.length === 1 ? "sheet" : "sheets"}
                  </div>
                </div>

                <div className="px-6 py-4 space-y-2">
                  {supplierSheets.map(sheet => (
                    <div key={sheet.id} className="flex items-center gap-3 py-2.5 px-4 rounded-xl"
                      style={{background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)"}}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c9a96e" strokeWidth="2" className="flex-shrink-0">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
                      </svg>
                      <span className="flex-1 text-sm text-white/70 truncate">{sheet.fileName}</span>
                      <span className="text-xs" style={{color: "rgba(240,240,245,0.35)"}}>
                        {sheet.entries.length} items · {new Date(sheet.uploadedAt).toLocaleDateString()}
                      </span>
                      <button onClick={() => deleteSheet(sheet.id)}
                        className="p-1.5 rounded-lg hover:bg-red-500/10 transition-colors"
                        title="Delete sheet">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="rgba(239,68,68,0.5)" strokeWidth="2">
                          <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
