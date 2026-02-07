"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Box,
  Eye,
  Share2,
  LogIn,
  UserCircle,
  ChevronRight,
  Building2,
  Shield,
  Sparkles
} from "lucide-react";

export default function LandingPage() {
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [guestToken, setGuestToken] = useState("");

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <header style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1rem 2rem",
        borderBottom: "1px solid var(--border)",
        background: "var(--card)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <div style={{
            width: "40px",
            height: "40px",
            background: "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
            borderRadius: "0.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <Building2 color="white" size={24} />
          </div>
          <span style={{ fontSize: "1.25rem", fontWeight: "700" }}>
            <span className="gradient-text">Archion</span> View
          </span>
        </div>

        <nav style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Link href="/dashboard" className="btn btn-ghost" style={{ textDecoration: "none" }}>
            Dashboard
          </Link>
          <Link href="/admin" className="btn btn-ghost" style={{ textDecoration: "none" }}>
            Admin
          </Link>
          <button className="btn btn-secondary">
            <LogIn size={18} />
            Login
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <section style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "4rem 2rem",
          background: "linear-gradient(180deg, #f8fafc 0%, #e2e8f0 100%)"
        }}>
          <div style={{
            maxWidth: "1200px",
            width: "100%",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            alignItems: "center"
          }}>
            {/* Left: Text Content */}
            <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.5rem 1rem",
                background: "rgba(37, 99, 235, 0.1)",
                borderRadius: "9999px",
                marginBottom: "1.5rem"
              }}>
                <Sparkles size={16} color="#2563eb" />
                <span style={{ fontSize: "0.875rem", color: "#2563eb", fontWeight: "500" }}>
                  Future of Architectural Collaboration
                </span>
              </div>

              <h1 style={{
                fontSize: "3.5rem",
                fontWeight: "700",
                lineHeight: "1.1",
                marginBottom: "1.5rem"
              }}>
                View & Annotate{" "}
                <span className="gradient-text">3D Models</span>{" "}
                in Your Browser
              </h1>

              <p style={{
                fontSize: "1.125rem",
                color: "var(--muted-foreground)",
                marginBottom: "2rem",
                maxWidth: "500px"
              }}>
                Experience architectural designs like never before. View, annotate,
                export, and securely share 3D models without installing any software.
              </p>

              <div style={{ display: "flex", gap: "1rem", marginBottom: "3rem" }}>
                <Link href="/dashboard" className="btn btn-primary" style={{
                  textDecoration: "none",
                  padding: "1rem 2rem",
                  fontSize: "1rem"
                }}>
                  <Box size={20} />
                  Open Project
                  <ChevronRight size={18} />
                </Link>

                <button
                  className="btn btn-secondary"
                  style={{ padding: "1rem 2rem", fontSize: "1rem" }}
                  onClick={() => setShowGuestModal(true)}
                >
                  <Eye size={20} />
                  View Shared Model
                </button>
              </div>

              {/* Trust Badges */}
              <div style={{ display: "flex", gap: "2rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Shield size={18} color="#22c55e" />
                  <span style={{ fontSize: "0.875rem", color: "var(--muted-foreground)" }}>
                    Secure Sharing
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Box size={18} color="#2563eb" />
                  <span style={{ fontSize: "0.875rem", color: "var(--muted-foreground)" }}>
                    GLTF/GLB Support
                  </span>
                </div>
              </div>
            </div>

            {/* Right: 3D Preview Illustration */}
            <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <div style={{
                background: "var(--card)",
                borderRadius: "1.5rem",
                padding: "1.5rem",
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
                border: "1px solid var(--border)"
              }}>
                <div style={{
                  height: "400px",
                  background: "linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 50%, #a5b4fc 100%)",
                  borderRadius: "1rem",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  overflow: "hidden"
                }}>
                  {/* Simulated 3D Model Wireframe */}
                  <svg viewBox="0 0 200 200" style={{ width: "60%", opacity: 0.3 }}>
                    <g stroke="#4f46e5" strokeWidth="0.5" fill="none">
                      {/* Building outline */}
                      <path d="M50,150 L50,70 L100,40 L150,70 L150,150 Z" />
                      <path d="M50,70 L100,100 L150,70" />
                      <path d="M100,100 L100,150" />
                      {/* Windows */}
                      <rect x="60" y="80" width="15" height="20" />
                      <rect x="85" y="110" width="30" height="40" />
                      <rect x="125" y="80" width="15" height="20" />
                      {/* Grid lines */}
                      <path d="M30,150 L170,150" strokeDasharray="2,2" />
                      <path d="M100,170 L100,30" strokeDasharray="2,2" />
                    </g>
                  </svg>

                  {/* Floating UI elements */}
                  <div style={{
                    position: "absolute",
                    top: "20px",
                    right: "20px",
                    background: "white",
                    padding: "0.5rem 1rem",
                    borderRadius: "0.5rem",
                    fontSize: "0.75rem",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                  }}>
                    🔄 Orbit Mode
                  </div>

                  <div style={{
                    position: "absolute",
                    bottom: "20px",
                    left: "20px",
                    background: "white",
                    padding: "0.75rem",
                    borderRadius: "0.5rem",
                    fontSize: "0.75rem",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                  }}>
                    <div style={{ fontWeight: "600", marginBottom: "0.25rem" }}>📍 Annotation #1</div>
                    <div style={{ color: "var(--muted-foreground)" }}>Check window alignment</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section style={{ padding: "4rem 2rem", background: "var(--card)" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <h2 style={{
              textAlign: "center",
              fontSize: "2rem",
              fontWeight: "700",
              marginBottom: "3rem"
            }}>
              Powerful Features for{" "}
              <span className="gradient-text">Architectural Professionals</span>
            </h2>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "2rem"
            }}>
              {[
                {
                  icon: <Eye size={24} />,
                  title: "Browser-Based Viewing",
                  description: "View 3D models directly in your browser. No downloads or plugins required."
                },
                {
                  icon: <Box size={24} />,
                  title: "Interactive Annotations",
                  description: "Pin comments directly on the 3D model for precise feedback and collaboration."
                },
                {
                  icon: <Share2 size={24} />,
                  title: "Secure Sharing",
                  description: "Share models securely with token-based access and expiry controls."
                }
              ].map((feature, i) => (
                <div key={i} className="card" style={{ padding: "2rem", textAlign: "center" }}>
                  <div style={{
                    width: "60px",
                    height: "60px",
                    background: "linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(124, 58, 237, 0.1))",
                    borderRadius: "1rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1.5rem",
                    color: "#2563eb"
                  }}>
                    {feature.icon}
                  </div>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: "600", marginBottom: "0.75rem" }}>
                    {feature.title}
                  </h3>
                  <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem" }}>
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer style={{
        padding: "2rem",
        borderTop: "1px solid var(--border)",
        textAlign: "center",
        color: "var(--muted-foreground)",
        fontSize: "0.875rem"
      }}>
        <p>© 2024 ArchionLabs. This system provides decision support, not official certification.</p>
      </footer>

      {/* Guest Access Modal */}
      {showGuestModal && (
        <div className="modal-backdrop" onClick={() => setShowGuestModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
              <UserCircle size={24} color="#2563eb" />
              <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Guest Access</h3>
            </div>

            <p style={{ color: "var(--muted-foreground)", marginBottom: "1.5rem" }}>
              Enter your access token to view a shared model.
            </p>

            <input
              type="text"
              className="input"
              placeholder="Enter access token..."
              value={guestToken}
              onChange={(e) => setGuestToken(e.target.value)}
              style={{ marginBottom: "1rem" }}
            />

            <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
              <button
                className="btn btn-secondary"
                onClick={() => setShowGuestModal(false)}
              >
                Cancel
              </button>
              <Link
                href="/viewer/shared"
                className="btn btn-primary"
                style={{ textDecoration: "none" }}
              >
                Access Model
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
