import { useState } from "react";

type Tab = "dashboard" | "projects" | "billing" | "settings";

export function App() {
  const [tab, setTab] = useState<Tab>("dashboard");

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header
        style={{
          borderBottom: "1px solid #e2e8f0",
          background: "#fff",
          padding: "0 1.5rem",
        }}
      >
        <div style={{ maxWidth: 960, margin: "0 auto", display: "flex", alignItems: "center", gap: "1.5rem", height: 56 }}>
          <strong style={{ fontSize: "1.05rem" }}>Acme SaaS</strong>
          <nav style={{ display: "flex", gap: "0.5rem" }}>
            {(
              [
                ["dashboard", "Dashboard"],
                ["projects", "Projects"],
                ["billing", "Billing"],
                ["settings", "Settings"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                style={{
                  border: "none",
                  background: tab === id ? "#e0e7ff" : "transparent",
                  color: tab === id ? "#3730a3" : "#64748b",
                  padding: "0.35rem 0.75rem",
                  borderRadius: 8,
                  cursor: "pointer",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                }}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </header>
      <main style={{ flex: 1, padding: "2rem 1.5rem" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          {tab === "dashboard" && (
            <section>
              <h1 style={{ marginTop: 0 }}>Dashboard</h1>
              <p>Welcome back. This is a minimal sample app for Velox Git + PR demos.</p>
              <ul>
                <li>3 active projects</li>
                <li>Last deploy: main @ healthy</li>
              </ul>
            </section>
          )}
          {tab === "projects" && (
            <section>
              <h1 style={{ marginTop: 0 }}>Projects</h1>
              <p>List of fake projects for UI exploration in E2E flows.</p>
              <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", borderRadius: 8, overflow: "hidden" }}>
                <thead>
                  <tr style={{ background: "#f1f5f9", textAlign: "left" }}>
                    <th style={{ padding: "0.75rem 1rem" }}>Name</th>
                    <th style={{ padding: "0.75rem 1rem" }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {["Alpha", "Beta", "Gamma"].map((name) => (
                    <tr key={name} style={{ borderTop: "1px solid #e2e8f0" }}>
                      <td style={{ padding: "0.75rem 1rem" }}>{name}</td>
                      <td style={{ padding: "0.75rem 1rem" }}>Active</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}
          {tab === "billing" && (
            <section>
              <h1 style={{ marginTop: 0 }}>Billing</h1>
              <p>Plan: <strong>Pro</strong> — renews monthly.</p>
              <button
                type="button"
                style={{
                  marginTop: "1rem",
                  padding: "0.6rem 1.2rem",
                  background: "#4f46e5",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Upgrade to Enterprise
              </button>
            </section>
          )}
          {tab === "settings" && (
            <section>
              <h1 style={{ marginTop: 0 }}>Settings</h1>
              <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600 }}>Workspace name</label>
              <input
                type="text"
                defaultValue="acme-corp"
                style={{ padding: "0.5rem 0.75rem", borderRadius: 8, border: "1px solid #cbd5e1", width: "100%", maxWidth: 360 }}
              />
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
