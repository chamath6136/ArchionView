"use client";

import Link from "next/link";
import {
    Building2,
    Calendar,
    ChevronRight,
    Eye,
    FolderOpen,
    Lock,
    Map,
    MessageSquare,
    MoreVertical,
    Plus,
    Search,
    Shield,
    Sparkles,
    User
} from "lucide-react";

// Mock project data
const projects = [
    {
        id: "1",
        name: "Modern Villa Design",
        thumbnail: "/thumbnails/villa.jpg",
        lastModified: "2 hours ago",
        accessLevel: "admin",
        annotations: 12,
        isPrivate: false
    },
    {
        id: "2",
        name: "Urban Office Complex",
        thumbnail: "/thumbnails/office.jpg",
        lastModified: "1 day ago",
        accessLevel: "comment",
        annotations: 8,
        isPrivate: true
    },
    {
        id: "3",
        name: "Residential Tower Block A",
        thumbnail: "/thumbnails/tower.jpg",
        lastModified: "3 days ago",
        accessLevel: "view",
        annotations: 5,
        isPrivate: false
    },
    {
        id: "4",
        name: "Community Center Renovation",
        thumbnail: "/thumbnails/community.jpg",
        lastModified: "1 week ago",
        accessLevel: "admin",
        annotations: 23,
        isPrivate: true
    },
    {
        id: "5",
        name: "Eco-Friendly Campus",
        thumbnail: "/thumbnails/campus.jpg",
        lastModified: "2 weeks ago",
        accessLevel: "comment",
        annotations: 15,
        isPrivate: false
    },
    {
        id: "6",
        name: "Historic Building Restoration",
        thumbnail: "/thumbnails/historic.jpg",
        lastModified: "1 month ago",
        accessLevel: "view",
        annotations: 3,
        isPrivate: false
    }
];

const getBadgeClass = (level: string) => {
    switch (level) {
        case "admin": return "badge-admin";
        case "comment": return "badge-comment";
        default: return "badge-view";
    }
};

const getBadgeLabel = (level: string) => {
    switch (level) {
        case "admin": return "Admin";
        case "comment": return "Comment";
        default: return "View";
    }
};

export default function DashboardPage() {
    return (
        <div style={{ minHeight: "100vh", background: "var(--background)" }}>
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
                        <span style={{ fontSize: "1.25rem", fontWeight: "700" }}>
                            <span className="gradient-text">Archion</span> View
                        </span>
                    </Link>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    {/* Search */}
                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        padding: "0.5rem 1rem",
                        background: "var(--secondary)",
                        borderRadius: "0.5rem",
                        width: "300px"
                    }}>
                        <Search size={18} color="var(--muted-foreground)" />
                        <input
                            type="text"
                            placeholder="Search projects..."
                            style={{
                                border: "none",
                                background: "transparent",
                                outline: "none",
                                flex: 1,
                                fontSize: "0.875rem"
                            }}
                        />
                    </div>

                    {/* User Profile */}
                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        padding: "0.5rem 1rem",
                        background: "var(--secondary)",
                        borderRadius: "0.5rem",
                        cursor: "pointer"
                    }}>
                        <div style={{
                            width: "32px",
                            height: "32px",
                            background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                            borderRadius: "50%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        }}>
                            <User size={18} color="white" />
                        </div>
                        <span style={{ fontSize: "0.875rem", fontWeight: "500" }}>Architect John</span>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main style={{ padding: "2rem", maxWidth: "1400px", margin: "0 auto" }}>
                {/* Page Header */}
                <div style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "2rem"
                }}>
                    <div>
                        <h1 style={{ fontSize: "2rem", fontWeight: "700", marginBottom: "0.5rem" }}>
                            My Projects
                        </h1>
                        <p style={{ color: "var(--muted-foreground)" }}>
                            View and manage your architectural models
                        </p>
                    </div>

                    <button className="btn btn-primary">
                        <Plus size={18} />
                        New Project
                    </button>
                </div>

                {/* Stats Bar */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: "1rem",
                    marginBottom: "2rem"
                }}>
                    {[
                        { icon: <FolderOpen size={20} />, label: "Total Projects", value: "6" },
                        { icon: <Eye size={20} />, label: "Views This Week", value: "234" },
                        { icon: <MessageSquare size={20} />, label: "New Annotations", value: "18" },
                        { icon: <Shield size={20} />, label: "Shared Projects", value: "3" }
                    ].map((stat, i) => (
                        <div key={i} className="card" style={{ padding: "1.5rem" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                                <div style={{
                                    width: "44px",
                                    height: "44px",
                                    background: "var(--secondary)",
                                    borderRadius: "0.5rem",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "var(--primary)"
                                }}>
                                    {stat.icon}
                                </div>
                                <div>
                                    <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem" }}>
                                        {stat.label}
                                    </p>
                                    <p style={{ fontSize: "1.5rem", fontWeight: "700" }}>
                                        {stat.value}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Floor Plan Studio Card */}
                <div style={{ marginBottom: "2rem" }}>
                    <Link
                        href="/floor-plan"
                        style={{ textDecoration: "none", color: "inherit" }}
                    >
                        <div className="card" style={{
                            background: "linear-gradient(135deg, rgba(37, 99, 235, 0.05), rgba(124, 58, 237, 0.1))",
                            border: "1px solid rgba(124, 58, 237, 0.2)",
                            padding: "1.5rem 2rem",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            cursor: "pointer",
                            transition: "all 0.2s",
                        }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "1.25rem" }}>
                                <div style={{
                                    width: "56px",
                                    height: "56px",
                                    background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                                    borderRadius: "0.75rem",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}>
                                    <Map size={28} color="white" />
                                </div>
                                <div>
                                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                                        <h3 style={{ fontSize: "1.125rem", fontWeight: "600" }}>Floor Plan Studio</h3>
                                        <span style={{
                                            background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                                            color: "white",
                                            padding: "0.125rem 0.5rem",
                                            borderRadius: "9999px",
                                            fontSize: "0.625rem",
                                            fontWeight: "600",
                                            textTransform: "uppercase",
                                        }}>New</span>
                                    </div>
                                    <p style={{ color: "var(--muted-foreground)", fontSize: "0.875rem" }}>
                                        Upload a 2D floor plan, edit it, and generate a 3D model instantly
                                    </p>
                                </div>
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                <Sparkles size={20} color="#7c3aed" />
                                <span style={{ fontWeight: "500", color: "#7c3aed" }}>Get Started</span>
                                <ChevronRight size={20} color="#7c3aed" />
                            </div>
                        </div>
                    </Link>
                </div>

                {/* Project Grid */}
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "1.5rem"
                }}>
                    {projects.map((project) => (
                        <div key={project.id} className="card" style={{ overflow: "hidden" }}>
                            {/* Thumbnail */}
                            <div style={{
                                height: "180px",
                                background: `linear-gradient(135deg, #e0e7ff ${parseInt(project.id) * 15}%, #c7d2fe ${50 + parseInt(project.id) * 5}%, #a5b4fc 100%)`,
                                position: "relative",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            }}>
                                {/* 3D Icon placeholder */}
                                <svg viewBox="0 0 100 100" style={{ width: "40%", opacity: 0.3 }}>
                                    <g stroke="#4f46e5" strokeWidth="1" fill="none">
                                        <path d="M20,70 L20,40 L50,25 L80,40 L80,70 L50,85 Z" />
                                        <path d="M20,40 L50,55 L80,40" />
                                        <path d="M50,55 L50,85" />
                                    </g>
                                </svg>

                                {/* Private Badge */}
                                {project.isPrivate && (
                                    <div style={{
                                        position: "absolute",
                                        top: "12px",
                                        left: "12px",
                                        background: "rgba(0,0,0,0.6)",
                                        color: "white",
                                        padding: "0.25rem 0.5rem",
                                        borderRadius: "0.25rem",
                                        fontSize: "0.75rem",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.25rem"
                                    }}>
                                        <Lock size={12} />
                                        Private
                                    </div>
                                )}

                                {/* More Options */}
                                <button style={{
                                    position: "absolute",
                                    top: "12px",
                                    right: "12px",
                                    width: "32px",
                                    height: "32px",
                                    background: "white",
                                    border: "none",
                                    borderRadius: "0.25rem",
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                }}>
                                    <MoreVertical size={16} />
                                </button>
                            </div>

                            {/* Content */}
                            <div style={{ padding: "1.5rem" }}>
                                <div style={{
                                    display: "flex",
                                    alignItems: "flex-start",
                                    justifyContent: "space-between",
                                    marginBottom: "0.75rem"
                                }}>
                                    <h3 style={{ fontSize: "1.125rem", fontWeight: "600" }}>
                                        {project.name}
                                    </h3>
                                    <span className={`badge ${getBadgeClass(project.accessLevel)}`}>
                                        {getBadgeLabel(project.accessLevel)}
                                    </span>
                                </div>

                                <div style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "1rem",
                                    marginBottom: "1rem",
                                    color: "var(--muted-foreground)",
                                    fontSize: "0.875rem"
                                }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                                        <Calendar size={14} />
                                        {project.lastModified}
                                    </div>
                                    <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                                        <MessageSquare size={14} />
                                        {project.annotations} annotations
                                    </div>
                                </div>

                                <Link
                                    href={`/viewer/${project.id}`}
                                    className="btn btn-primary"
                                    style={{
                                        width: "100%",
                                        textDecoration: "none"
                                    }}
                                >
                                    <Eye size={18} />
                                    Open in Viewer
                                    <ChevronRight size={16} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
