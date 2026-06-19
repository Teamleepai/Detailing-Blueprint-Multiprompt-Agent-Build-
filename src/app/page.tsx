"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (mode === "signup" && !name) {
      setError("Please enter your name.");
      return;
    }
    localStorage.setItem("scent_user", JSON.stringify({ email, name: name || email.split("@")[0] }));
    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0f]" />
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-[#c9a96e]/5 blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-[#c9a96e]/4 blur-[100px]" />

      <div className="relative z-10 w-full max-w-md px-6">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 shadow-lg shadow-[#c9a96e]/20" style={{background: "linear-gradient(135deg, #c9a96e 0%, #f0d5a0 50%, #b8860b 100%)"}}>
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <path d="M16 4C16 4 8 10 8 18C8 22.4 11.6 26 16 26C20.4 26 24 22.4 24 18C24 10 16 4 16 4Z" fill="white" fillOpacity="0.9"/>
              <path d="M16 10C16 10 12 14 12 18C12 20.2 13.8 22 16 22C18.2 22 20 20.2 20 18C20 14 16 10 16 10Z" fill="white" fillOpacity="0.5"/>
            </svg>
          </div>
          <h1 className="text-3xl font-bold" style={{background: "linear-gradient(135deg, #c9a96e, #f0d5a0, #c9a96e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"}}>
            The Scent Factory
          </h1>
          <p className="text-white/40 mt-2 text-sm">Fragrance Price Intelligence Platform</p>
        </div>

        <div className="rounded-2xl p-8 shadow-2xl" style={{background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.08)"}}>
          <div className="flex rounded-xl overflow-hidden mb-8 p-1" style={{background: "rgba(255,255,255,0.05)"}}>
            {(["login", "signup"] as const).map(m => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(""); }}
                className="flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200"
                style={mode === m ? {background: "linear-gradient(135deg, #c9a96e 0%, #f0d5a0 50%, #b8860b 100%)", color: "#0a0a0f"} : {color: "rgba(240,240,245,0.5)"}}
              >
                {m === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider mb-2" style={{color: "rgba(240,240,245,0.5)"}}>Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="John Smith"
                  className="w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-all"
                  style={{background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#f0f0f5"}}
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2" style={{color: "rgba(240,240,245,0.5)"}}>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-all"
                style={{background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#f0f0f5"}}
              />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2" style={{color: "rgba(240,240,245,0.5)"}}>Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl px-4 py-3 text-sm focus:outline-none transition-all"
                style={{background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#f0f0f5"}}
              />
            </div>

            {error && (
              <div className="rounded-xl px-4 py-3 text-red-400 text-sm" style={{background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)"}}>
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full font-semibold py-3.5 rounded-xl text-sm mt-2 shadow-lg transition-all duration-200 hover:opacity-90"
              style={{background: "linear-gradient(135deg, #c9a96e 0%, #f0d5a0 50%, #b8860b 100%)", color: "#0a0a0f", boxShadow: "0 4px 20px rgba(201,169,110,0.3)"}}
            >
              {mode === "login" ? "Sign In to Dashboard" : "Create Account"}
            </button>
          </form>

          {mode === "login" && (
            <p className="text-center text-xs mt-6" style={{color: "rgba(240,240,245,0.3)"}}>
              Demo: enter any email & password to continue
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
