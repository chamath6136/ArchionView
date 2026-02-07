"use client";

import Link from "next/link";
import {
    Building2,
    Calendar,
    Download,
    Eye,
    FileText,
    LogOut,
    MessageSquare,
    Settings,
    TrendingUp,
    User,
    Users
} from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell
} from "recharts";

// Mock data for charts
const viewerSessionData = [
    { name: "Mon", sessions: 45 },
    { name: "Tue", sessions: 62 },
    { name: "Wed", sessions: 78 },
    { name: "Thu", sessions: 56 },
    { name: "Fri", sessions: 89 },
    { name: "Sat", sessions: 34 },
    { name: "Sun", sessions: 28 }
];

const annotationData = [
    { name: "Week 1", annotations: 23 },
    { name: "Week 2", annotations: 45 },
    { name: "Week 3", annotations: 38 },
    { name: "Week 4", annotations: 67 }
];

const exportData = [
    { name: "GLTF", value: 45, color: "#2563eb" },
    { name: "OBJ", value: 30, color: "#7c3aed" },
    { name: "FBX", value: 15, color: "#f59e0b" },
    { name: "Screenshot", value: 10, color: "#22c55e" }
];

const accessLogs = [
    { user: "john.architect@email.com", action: "Viewed", project: "Modern Villa Design", time: "2 mins ago" },
    { user: "jane.engineer@email.com", action: "Exported", project: "Urban Office Complex", time: "15 mins ago" },
    { user: "guest_token_abc", action: "Viewed", project: "Community Center", time: "1 hour ago" },
    { user: "admin@archionlabs.com", action: "Shared", project: "Eco Campus", time: "3 hours ago" },
    { user: "student@university.edu", action: "Annotated", project: "Historic Building", time: "5 hours ago" }
];

export default function AdminPage() {
    return (
        <div style={{ minHeight: "100vh", display: "flex", background: "var(--background)" }}>
            {/* Sidebar */}
            <aside style={{
                width: "260px",
                background: "var(--card)",
                borderRight: "1px solid var(--border)",
                display: "flex",
                flexDirection: "column"
            }}>
                {/* Logo */}
                <div style={{
                    padding: "1.5rem",
                    borderBottom: "1px solid var(--border)"
                }}>
                    <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none", color: "inherit" }}>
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
                        <div>
                            <span style={{ fontSize: "1.125rem", fontWeight: "700" }}>
                                <span className="gradient-text">Archion</span> View
                            </span>
                            <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>Admin Panel</p>
                        </div>
                    </Link>
                </div>

                {/* Navigation */}
                <nav style={{ flex: 1, padding: "1rem" }}>
                    <div style={{ marginBottom: "1.5rem" }}>
                        <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.5rem", paddingLeft: "0.75rem" }}>
                            OVERVIEW
                        </p>
                        {[
                            { icon: <TrendingUp size={18} />, label: "Dashboard", active: true },
                            { icon: <FileText size={18} />, label: "Reports" },
                            { icon: <Users size={18} />, label: "Users" }
                        ].map((item, i) => (
                            <button
                                key={i}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.75rem",
                                    width: "100%",
                                    padding: "0.75rem",
                                    border: "none",
                                    borderRadius: "0.5rem",
                                    background: item.active ? "var(--primary)" : "transparent",
                                    color: item.active ? "white" : "var(--foreground)",
                                    cursor: "pointer",
                                    marginBottom: "0.25rem",
                                    textAlign: "left"
                                }}
                            >
                                {item.icon}
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <div>
                        <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", marginBottom: "0.5rem", paddingLeft: "0.75rem" }}>
                            SETTINGS
                        </p>
                        {[
                            { icon: <Settings size={18} />, label: "Preferences" },
                            { icon: <User size={18} />, label: "Account" }
                        ].map((item, i) => (
                            <button
                                key={i}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.75rem",
                                    width: "100%",
                                    padding: "0.75rem",
                                    border: "none",
                                    borderRadius: "0.5rem",
                                    background: "transparent",
                                    color: "var(--foreground)",
                                    cursor: "pointer",
                                    marginBottom: "0.25rem",
                                    textAlign: "left"
                                }}
                            >
                                {item.icon}
                                {item.label}
                            </button>
                        ))}
                    </div>
                </nav>

                {/* Logout */}
                <div style={{ padding: "1rem", borderTop: "1px solid var(--border)" }}>
                    <Link
                        href="/"
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.75rem",
                            padding: "0.75rem",
                            color: "var(--muted-foreground)",
                            textDecoration: "none",
                            borderRadius: "0.5rem"
                        }}
                    >
                        <LogOut size={18} />
                        Back to App
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, overflow: "auto" }}>
                {/* Header */}
                <header style={{
                    padding: "1.5rem 2rem",
                    borderBottom: "1px solid var(--border)",
                    background: "var(--card)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between"
                }}>
                    <div>
                        <h1 style={{ fontSize: "1.5rem", fontWeight: "700", marginBottom: "0.25rem" }}>
                            Analytics Dashboard
                        </h1>
                        <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem" }}>
                            Monitor system usage and activity
                        </p>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <span style={{ fontSize: "0.875rem", color: "var(--muted-foreground)" }}>
                            <Calendar size={14} style={{ display: "inline", marginRight: "0.25rem" }} />
                            Last 7 days
                        </span>
                    </div>
                </header>

                {/* Stats Grid */}
                <div style={{ padding: "2rem" }}>
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: "1.5rem",
                        marginBottom: "2rem"
                    }}>
                        {[
                            { icon: <Eye size={24} />, label: "Total Sessions", value: "1,234", change: "+12%" },
                            { icon: <MessageSquare size={24} />, label: "Annotations", value: "567", change: "+8%" },
                            { icon: <Download size={24} />, label: "Exports", value: "89", change: "+23%" },
                            { icon: <Users size={24} />, label: "Active Users", value: "45", change: "+5%" }
                        ].map((stat, i) => (
                            <div key={i} className="card" style={{ padding: "1.5rem" }}>
                                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                                    <div style={{
                                        width: "48px",
                                        height: "48px",
                                        background: "linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(124, 58, 237, 0.1))",
                                        borderRadius: "0.75rem",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        color: "#2563eb"
                                    }}>
                                        {stat.icon}
                                    </div>
                                    <span style={{
                                        fontSize: "0.75rem",
                                        fontWeight: "500",
                                        color: "#22c55e",
                                        background: "rgba(34, 197, 94, 0.1)",
                                        padding: "0.25rem 0.5rem",
                                        borderRadius: "0.25rem"
                                    }}>
                                        {stat.change}
                                    </span>
                                </div>
                                <div style={{ marginTop: "1rem" }}>
                                    <p style={{ fontSize: "2rem", fontWeight: "700" }}>{stat.value}</p>
                                    <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem" }}>{stat.label}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Charts Row */}
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "2fr 1fr",
                        gap: "1.5rem",
                        marginBottom: "2rem"
                    }}>
                        {/* Viewer Sessions Chart */}
                        <div className="card" style={{ padding: "1.5rem" }}>
                            <h3 style={{ fontSize: "1rem", fontWeight: "600", marginBottom: "1.5rem" }}>
                                Viewer Sessions
                            </h3>
                            <div style={{ height: "250px" }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={viewerSessionData}>
                                        <defs>
                                            <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                        <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                                        <YAxis stroke="#64748b" fontSize={12} />
                                        <Tooltip />
                                        <Area
                                            type="monotone"
                                            dataKey="sessions"
                                            stroke="#2563eb"
                                            fillOpacity={1}
                                            fill="url(#colorSessions)"
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Export Types Chart */}
                        <div className="card" style={{ padding: "1.5rem" }}>
                            <h3 style={{ fontSize: "1rem", fontWeight: "600", marginBottom: "1.5rem" }}>
                                Export Types
                            </h3>
                            <div style={{ height: "250px" }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={exportData}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={60}
                                            outerRadius={80}
                                            paddingAngle={5}
                                            dataKey="value"
                                        >
                                            {exportData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", justifyContent: "center" }}>
                                {exportData.map((item) => (
                                    <div key={item.name} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                        <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: item.color }} />
                                        <span style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>{item.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Second Charts Row */}
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "1.5rem"
                    }}>
                        {/* Annotation Activity Chart */}
                        <div className="card" style={{ padding: "1.5rem" }}>
                            <h3 style={{ fontSize: "1rem", fontWeight: "600", marginBottom: "1.5rem" }}>
                                Annotation Activity
                            </h3>
                            <div style={{ height: "200px" }}>
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={annotationData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                        <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                                        <YAxis stroke="#64748b" fontSize={12} />
                                        <Tooltip />
                                        <Bar dataKey="annotations" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Access Logs */}
                        <div className="card" style={{ padding: "1.5rem" }}>
                            <h3 style={{ fontSize: "1rem", fontWeight: "600", marginBottom: "1rem" }}>
                                Recent Access Logs
                            </h3>
                            <div style={{ overflow: "auto" }}>
                                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.875rem" }}>
                                    <thead>
                                        <tr style={{ borderBottom: "1px solid var(--border)", textAlign: "left" }}>
                                            <th style={{ padding: "0.75rem 0.5rem", color: "var(--muted-foreground)", fontWeight: "500" }}>User</th>
                                            <th style={{ padding: "0.75rem 0.5rem", color: "var(--muted-foreground)", fontWeight: "500" }}>Action</th>
                                            <th style={{ padding: "0.75rem 0.5rem", color: "var(--muted-foreground)", fontWeight: "500" }}>Time</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {accessLogs.map((log, i) => (
                                            <tr key={i} style={{ borderBottom: "1px solid var(--border)" }}>
                                                <td style={{ padding: "0.75rem 0.5rem" }}>
                                                    <span style={{
                                                        maxWidth: "150px",
                                                        overflow: "hidden",
                                                        textOverflow: "ellipsis",
                                                        whiteSpace: "nowrap",
                                                        display: "block"
                                                    }}>
                                                        {log.user}
                                                    </span>
                                                </td>
                                                <td style={{ padding: "0.75rem 0.5rem" }}>
                                                    <span className={`badge ${log.action === "Viewed" ? "badge-view" : log.action === "Annotated" ? "badge-comment" : "badge-admin"}`}>
                                                        {log.action}
                                                    </span>
                                                </td>
                                                <td style={{ padding: "0.75rem 0.5rem", color: "var(--muted-foreground)" }}>
                                                    {log.time}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Disclaimer */}
                    <div style={{
                        marginTop: "2rem",
                        padding: "1rem",
                        background: "var(--secondary)",
                        borderRadius: "0.5rem",
                        textAlign: "center",
                        fontSize: "0.75rem",
                        color: "var(--muted-foreground)"
                    }}>
                        This system provides decision support, not official certification. Data shown is for demonstration purposes only.
                    </div>
                </div>
            </main>
        </div>
    );
}
