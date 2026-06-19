export interface FragranceEntry {
  fragranceName: string;
  supplier: string;
  pricePerKg: number;
  unit: string;
  notes?: string;
}

export interface UploadedSheet {
  id: string;
  fileName: string;
  uploadedAt: string;
  supplier: string;
  entries: FragranceEntry[];
}

export interface FragranceAnalysis {
  fragranceName: string;
  entries: {
    supplier: string;
    pricePerKg: number;
    unit: string;
    sheetId: string;
  }[];
  cheapestSupplier: string;
  cheapestPrice: number;
  savingsVsAvg: number;
}

export function getSheets(): UploadedSheet[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem("scent_sheets");
  return raw ? JSON.parse(raw) : [];
}

export function saveSheets(sheets: UploadedSheet[]) {
  localStorage.setItem("scent_sheets", JSON.stringify(sheets));
}

export function analyzeFragrances(sheets: UploadedSheet[]): FragranceAnalysis[] {
  const map = new Map<string, FragranceAnalysis["entries"]>();

  for (const sheet of sheets) {
    for (const entry of sheet.entries) {
      const key = entry.fragranceName.trim().toLowerCase();
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push({
        supplier: entry.supplier,
        pricePerKg: entry.pricePerKg,
        unit: entry.unit,
        sheetId: sheet.id,
      });
    }
  }

  const results: FragranceAnalysis[] = [];
  map.forEach((entries, key) => {
    const sorted = [...entries].sort((a, b) => a.pricePerKg - b.pricePerKg);
    const cheapest = sorted[0];
    const avg = entries.reduce((s, e) => s + e.pricePerKg, 0) / entries.length;
    const savingsVsAvg = entries.length > 1 ? ((avg - cheapest.pricePerKg) / avg) * 100 : 0;

    // Capitalize name
    const fragranceName = key.replace(/\b\w/g, c => c.toUpperCase());

    results.push({
      fragranceName,
      entries: sorted,
      cheapestSupplier: cheapest.supplier,
      cheapestPrice: cheapest.pricePerKg,
      savingsVsAvg,
    });
  });

  return results.sort((a, b) => a.fragranceName.localeCompare(b.fragranceName));
}
