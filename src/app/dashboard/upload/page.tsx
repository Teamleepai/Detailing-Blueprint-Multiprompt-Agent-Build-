"use client";
import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import * as XLSX from "xlsx";
import { getSheets, saveSheets, FragranceEntry } from "@/lib/types";

interface ParsedRow {
  fragranceName: string;
  pricePerKg: number;
  unit: string;
  notes: string;
}

function parseSheet(data: unknown[][]): ParsedRow[] {
  if (!data || data.length < 2) return [];

  const headers = (data[0] as string[]).map(h => String(h || "").toLowerCase().trim());

  const nameIdx = headers.findIndex(h => h.includes("fragrance") || h.includes("name") || h.includes("product") || h.includes("oil") || h.includes("scent"));
  const priceIdx = headers.findIndex(h => h.includes("price") || h.includes("cost") || h.includes("rate") || h.includes("£") || h.includes("$") || h.includes("gbp") || h.includes("usd"));
  const unitIdx = headers.findIndex(h => h.includes("unit") || h.includes("uom") || h.includes("per"));
  const notesIdx = headers.findIndex(h => h.includes("note") || h.includes("comment") || h.includes("remark"));

  if (nameIdx === -1 || priceIdx === -1) return [];

  const rows: ParsedRow[] = [];
  for (let i = 1; i < data.length; i++) {
    const row = data[i] as (string | number)[];
    const name = String(row[nameIdx] || "").trim();
    const rawPrice = row[priceIdx];
    const priceStr = String(rawPrice || "").replace(/[£$€,\s]/g, "");
    const price = parseFloat(priceStr);

    if (!name || isNaN(price) || price <= 0) continue;

    rows.push({
      fragranceName: name,
      pricePerKg: price,
      unit: unitIdx >= 0 ? String(row[unitIdx] || "kg").trim() : "kg",
      notes: notesIdx >= 0 ? String(row[notesIdx] || "").trim() : "",
    });
  }
  return rows;
}

export default function UploadPage() {
  const [supplierName, setSupplierName] = useState("");
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<ParsedRow[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  function processFile(f: File) {
    setError("");
    setPreview([]);
    setFile(f);
    setLoading(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: "array" });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as unknown[][];
        const parsed = parseSheet(rows);
        if (parsed.length === 0) {
          setError("Could not parse this file. Make sure it has columns for fragrance name and price.");
        } else {
          setPreview(parsed);
        }
      } catch {
        setError("Failed to read the file. Please ensure it's a valid Excel or CSV file.");
      } finally {
        setLoading(false);
      }
    };
    reader.readAsArrayBuffer(f);
  }

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) processFile(f);
  }, []);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) processFile(f);
  }

  function handleSave() {
    if (!supplierName.trim()) { setError("Please enter a supplier name."); return; }
    if (preview.length === 0) { setError("No data to save."); return; }

    const entries: FragranceEntry[] = preview.map(r => ({
      fragranceName: r.fragranceName,
      supplier: supplierName.trim(),
      pricePerKg: r.pricePerKg,
      unit: r.unit,
      notes: r.notes,
    }));

    const sheets = getSheets();
    sheets.push({
      id: Date.now().toString(),
      fileName: file?.name || "upload.xlsx",
      uploadedAt: new Date().toISOString(),
      supplier: supplierName.trim(),
      entries,
    });
    saveSheets(sheets);
    setSuccess(true);
    setTimeout(() => router.push("/dashboard/analysis"), 1500);
  }

  if (success) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-xl font-bold text-white mb-2">Data Saved!</h2>
          <p className="text-sm" style={{color: "rgba(240,240,245,0.4)"}}>Redirecting to price analysis...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Upload Supplier Data</h1>
        <p className="text-sm mt-1" style={{color: "rgba(240,240,245,0.45)"}}>
          Upload Excel (.xlsx, .xls) or CSV files with fragrance pricing
        </p>
      </div>

      {/* Instructions */}
      <div className="rounded-2xl p-5" style={{background: "rgba(201,169,110,0.05)", border: "1px solid rgba(201,169,110,0.15)"}}>
        <h3 className="text-sm font-semibold mb-3" style={{color: "#c9a96e"}}>Expected Format</h3>
        <p className="text-xs mb-3" style={{color: "rgba(240,240,245,0.5)"}}>
          Your Excel sheet should have columns like:
        </p>
        <div className="overflow-x-auto rounded-xl" style={{background: "rgba(0,0,0,0.3)"}}>
          <table className="text-xs w-full">
            <thead>
              <tr style={{borderBottom: "1px solid rgba(255,255,255,0.08)"}}>
                {["Fragrance Name", "Price (£/kg)", "Unit", "Notes"].map(h => (
                  <th key={h} className="px-4 py-2 text-left font-medium" style={{color: "#c9a96e"}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["Rose Absolute", "£245.00", "kg", "Grade A"],
                ["Sandalwood Oil", "£180.50", "kg", ""],
                ["Vanilla CO2", "£95.00", "kg", "Organic"],
              ].map((row, i) => (
                <tr key={i} style={{borderBottom: "1px solid rgba(255,255,255,0.04)"}}>
                  {row.map((cell, j) => (
                    <td key={j} className="px-4 py-2" style={{color: "rgba(240,240,245,0.6)"}}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Supplier name */}
      <div>
        <label className="block text-xs font-medium uppercase tracking-wider mb-2" style={{color: "rgba(240,240,245,0.5)"}}>
          Supplier Name
        </label>
        <input
          type="text"
          value={supplierName}
          onChange={e => setSupplierName(e.target.value)}
          placeholder="e.g. Givaudan, Firmenich, IFF..."
          className="w-full rounded-xl px-4 py-3 text-sm focus:outline-none"
          style={{background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#f0f0f5"}}
        />
      </div>

      {/* Drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onClick={() => fileRef.current?.click()}
        className="rounded-2xl p-10 text-center cursor-pointer transition-all duration-200"
        style={{
          background: dragging ? "rgba(201,169,110,0.08)" : "rgba(255,255,255,0.02)",
          border: `2px dashed ${dragging ? "rgba(201,169,110,0.5)" : file ? "rgba(52,211,153,0.3)" : "rgba(255,255,255,0.1)"}`,
        }}
      >
        <input ref={fileRef} type="file" accept=".xlsx,.xls,.csv" className="hidden" onChange={handleFileChange} />
        {loading ? (
          <div>
            <div className="w-10 h-10 rounded-full border-2 border-t-transparent mx-auto mb-3 animate-spin" style={{borderColor: "#c9a96e", borderTopColor: "transparent"}} />
            <p className="text-sm" style={{color: "rgba(240,240,245,0.5)"}}>Parsing file...</p>
          </div>
        ) : file ? (
          <div>
            <div className="text-3xl mb-2">📄</div>
            <p className="text-sm font-medium text-white">{file.name}</p>
            <p className="text-xs mt-1" style={{color: "rgba(240,240,245,0.4)"}}>Click to replace</p>
          </div>
        ) : (
          <div>
            <div className="text-3xl mb-3">📤</div>
            <p className="text-sm font-medium text-white">Drop your Excel file here</p>
            <p className="text-xs mt-1" style={{color: "rgba(240,240,245,0.4)"}}>or click to browse · .xlsx, .xls, .csv</p>
          </div>
        )}
      </div>

      {error && (
        <div className="rounded-xl px-4 py-3 text-red-400 text-sm" style={{background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)"}}>
          {error}
        </div>
      )}

      {/* Preview */}
      {preview.length > 0 && (
        <div className="rounded-2xl overflow-hidden" style={{background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)"}}>
          <div className="flex items-center justify-between px-5 py-4" style={{borderBottom: "1px solid rgba(255,255,255,0.06)"}}>
            <h3 className="text-sm font-semibold text-white">
              Preview — {preview.length} fragrances found
            </h3>
            <span className="text-xs px-2 py-1 rounded-full" style={{background: "rgba(52,211,153,0.1)", color: "#34d399"}}>
              ✓ Parsed successfully
            </span>
          </div>
          <div className="overflow-x-auto max-h-72 overflow-y-auto">
            <table className="w-full text-xs">
              <thead className="sticky top-0" style={{background: "rgba(10,10,15,0.9)"}}>
                <tr style={{borderBottom: "1px solid rgba(255,255,255,0.06)"}}>
                  {["Fragrance Name", "Price/kg", "Unit", "Notes"].map(h => (
                    <th key={h} className="px-5 py-3 text-left font-medium" style={{color: "rgba(240,240,245,0.4)"}}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {preview.map((row, i) => (
                  <tr key={i} style={{borderBottom: "1px solid rgba(255,255,255,0.03)"}}>
                    <td className="px-5 py-3 font-medium text-white">{row.fragranceName}</td>
                    <td className="px-5 py-3 font-bold" style={{color: "#34d399"}}>£{row.pricePerKg.toFixed(2)}</td>
                    <td className="px-5 py-3" style={{color: "rgba(240,240,245,0.5)"}}>{row.unit}</td>
                    <td className="px-5 py-3" style={{color: "rgba(240,240,245,0.4)"}}>{row.notes || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-4" style={{borderTop: "1px solid rgba(255,255,255,0.06)"}}>
            <button
              onClick={handleSave}
              className="w-full font-semibold py-3 rounded-xl text-sm transition-all hover:opacity-90"
              style={{background: "linear-gradient(135deg, #c9a96e 0%, #f0d5a0 50%, #b8860b 100%)", color: "#0a0a0f"}}>
              Save & Analyze Prices
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
