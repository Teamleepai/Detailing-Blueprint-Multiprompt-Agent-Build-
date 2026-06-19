"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";

const NAV = [
  { href: "/dashboard", label: "Overview", icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
  )},
  { href: "/dashboard/upload", label: "Upload Data", icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
  )},
  { href: "/dashboard/analysis", label: "Price Analysis", icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
  )},
  { href: "/dashboard/suppliers", label: "Suppliers", icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  )},
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<{email: string; name: string} | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const stored = localStorage.getItem("scent_user");
    if (!stored) { router.push("/"); return; }
    setUser(JSON.parse(stored));
  }, [router]);

  function logout() {
    localStorage.removeItem("scent_user");
    router.push("/");
  }

  return (
    <div className="min-h-screen flex" style={{background: "#0a0a0f"}}>
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
        style={{background: "rgba(255,255,255,0.03)", borderRight: "1px solid rgba(255,255,255,0.06)"}}>

        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-6">
          <div className="flex items-center justify-center w-9 h-9 rounded-xl shadow-lg flex-shrink-0"
            style={{background: "linear-gradient(135deg, #c9a96e 0%, #f0d5a0 50%, #b8860b 100%)"}}>
            <svg width="18" height="18" viewBox="0 0 32 32" fill="none">
              <path d="M16 4C16 4 8 10 8 18C8 22.4 11.6 26 16 26C20.4 26 24 22.4 24 18C24 10 16 4 16 4Z" fill="white" fillOpacity="0.9"/>
            </svg>
          </div>
          <div>
            <div className="text-sm font-bold" style={{background: "linear-gradient(135deg, #c9a96e, #f0d5a0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>
              Scent Factory
            </div>
            <div className="text-xs" style={{color: "rgba(240,240,245,0.35)"}}>Price Intelligence</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV.map(item => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
                style={active ? {
                  background: "linear-gradient(135deg, rgba(201,169,110,0.15), rgba(240,213,160,0.1))",
                  color: "#c9a96e",
                  border: "1px solid rgba(201,169,110,0.2)"
                } : {
                  color: "rgba(240,240,245,0.5)"
                }}
              >
                <span style={active ? {color: "#c9a96e"} : {color: "rgba(240,240,245,0.3)"}}>{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* User */}
        <div className="px-4 py-5" style={{borderTop: "1px solid rgba(255,255,255,0.06)"}}>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
              style={{background: "linear-gradient(135deg, #c9a96e, #f0d5a0)", color: "#0a0a0f"}}>
              {user?.name?.[0]?.toUpperCase() || "U"}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white/80 truncate">{user?.name}</div>
              <div className="text-xs truncate" style={{color: "rgba(240,240,245,0.35)"}}>{user?.email}</div>
            </div>
            <button onClick={logout} className="flex-shrink-0 p-1.5 rounded-lg hover:bg-white/5 transition-colors" title="Sign out">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(240,240,245,0.4)" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay on mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="flex items-center justify-between px-6 py-4" style={{borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)"}}>
          <button className="lg:hidden p-2 rounded-lg" style={{color: "rgba(240,240,245,0.5)"}} onClick={() => setSidebarOpen(!sidebarOpen)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <div className="text-sm font-medium" style={{color: "rgba(240,240,245,0.6)"}}>
            Welcome back, <span style={{color: "#c9a96e"}}>{user?.name}</span>
          </div>
          <Link href="/dashboard/upload"
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 hover:opacity-90"
            style={{background: "linear-gradient(135deg, #c9a96e 0%, #f0d5a0 50%, #b8860b 100%)", color: "#0a0a0f"}}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            Upload Sheet
          </Link>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
