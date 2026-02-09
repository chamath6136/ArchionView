"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Grid, PerspectiveCamera } from "@react-three/drei";
import { Suspense, useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import FloorPlan3DModel from "@/components/FloorPlan3DGenerator";
import { FloorPlan } from "@/types/floorPlanTypes";
import {
    ArrowLeft,
    Building2,
    Camera,
    Download,
    Eye,
    Hand,
    Maximize2,
    MessageSquare,
    Move3D,
    RotateCcw,
    Share2,
    User,
    Wifi,
    WifiOff,
    X,
    ZoomIn
} from "lucide-react";

// Sample 3D Building Model
function BuildingModel() {
    return (
        <group>
            {/* Main Building Base */}
            <mesh position={[0, 1.5, 0]}>
                <boxGeometry args={[4, 3, 3]} />
                <meshStandardMaterial color="#94a3b8" />
            </mesh>

            {/* Roof */}
            <mesh position={[0, 3.5, 0]}>
                <boxGeometry args={[4.5, 0.5, 3.5]} />
                <meshStandardMaterial color="#64748b" />
            </mesh>

            {/* Windows - Front */}
            <mesh position={[-1, 1.5, 1.51]}>
                <boxGeometry args={[0.8, 1, 0.1]} />
                <meshStandardMaterial color="#93c5fd" transparent opacity={0.7} />
            </mesh>
            <mesh position={[1, 1.5, 1.51]}>
                <boxGeometry args={[0.8, 1, 0.1]} />
                <meshStandardMaterial color="#93c5fd" transparent opacity={0.7} />
            </mesh>

            {/* Door */}
            <mesh position={[0, 0.75, 1.51]}>
                <boxGeometry args={[0.8, 1.5, 0.1]} />
                <meshStandardMaterial color="#92400e" />
            </mesh>

            {/* Side Extension */}
            <mesh position={[3, 1, 0]}>
                <boxGeometry args={[2, 2, 2]} />
                <meshStandardMaterial color="#a1a1aa" />
            </mesh>

            {/* Side Extension Roof */}
            <mesh position={[3, 2.25, 0]}>
                <boxGeometry args={[2.3, 0.3, 2.3]} />
                <meshStandardMaterial color="#71717a" />
            </mesh>

            {/* Ground Plane */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
                <planeGeometry args={[20, 20]} />
                <meshStandardMaterial color="#e2e8f0" />
            </mesh>
        </group>
    );
}

// 2D Floor Plan Mini-Map Component
function FloorPlanMiniMap() {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div style={{
            position: "absolute",
            top: "1rem",
            right: "1rem",
            zIndex: 10,
            transition: "all 0.3s ease"
        }}>
            <div style={{
                background: "var(--card)",
                borderRadius: "0.75rem",
                boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
                overflow: "hidden",
                border: "1px solid var(--border)"
            }}>
                {/* Header */}
                <div style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0.5rem 0.75rem",
                    borderBottom: "1px solid var(--border)",
                    background: "linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(124, 58, 237, 0.1))"
                }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <rect x="3" y="3" width="18" height="18" rx="2" />
                            <line x1="9" y1="3" x2="9" y2="21" />
                            <line x1="3" y1="9" x2="21" y2="9" />
                        </svg>
                        <span style={{ fontSize: "0.7rem", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" }}>Floor Plan</span>
                    </div>
                    <button
                        onClick={() => setIsExpanded(!isExpanded)}
                        style={{
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            padding: "0.25rem",
                            borderRadius: "0.25rem",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        }}
                        title={isExpanded ? "Minimize" : "Expand"}
                    >
                        {isExpanded ? (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="4 14 10 14 10 20" />
                                <polyline points="20 10 14 10 14 4" />
                                <line x1="14" y1="10" x2="21" y2="3" />
                                <line x1="3" y1="21" x2="10" y2="14" />
                            </svg>
                        ) : (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="15 3 21 3 21 9" />
                                <polyline points="9 21 3 21 3 15" />
                                <line x1="21" y1="3" x2="14" y2="10" />
                                <line x1="3" y1="21" x2="10" y2="14" />
                            </svg>
                        )}
                    </button>
                </div>

                {/* Floor Plan SVG */}
                <div style={{
                    padding: "0.75rem",
                    background: "#f8fafc",
                    width: isExpanded ? "280px" : "160px",
                    height: isExpanded ? "200px" : "120px",
                    transition: "all 0.3s ease"
                }}>
                    <svg
                        viewBox="0 0 140 100"
                        width="100%"
                        height="100%"
                        style={{ display: "block" }}
                    >
                        {/* Grid Background */}
                        <defs>
                            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#e2e8f0" strokeWidth="0.5" />
                            </pattern>
                        </defs>
                        <rect width="140" height="100" fill="url(#grid)" />

                        {/* Main Building - Outer Walls */}
                        <rect
                            x="20"
                            y="25"
                            width="60"
                            height="50"
                            fill="#e2e8f0"
                            stroke="#64748b"
                            strokeWidth="2"
                            rx="1"
                        />

                        {/* Main Building - Room Dividers */}
                        <line x1="50" y1="25" x2="50" y2="55" stroke="#94a3b8" strokeWidth="1.5" />
                        <line x1="20" y1="55" x2="80" y2="55" stroke="#94a3b8" strokeWidth="1.5" />

                        {/* Front Door */}
                        <rect x="45" y="73" width="10" height="4" fill="#92400e" />

                        {/* Windows - Front */}
                        <rect x="28" y="73" width="8" height="2" fill="#93c5fd" stroke="#60a5fa" strokeWidth="0.5" />
                        <rect x="64" y="73" width="8" height="2" fill="#93c5fd" stroke="#60a5fa" strokeWidth="0.5" />

                        {/* Side Extension */}
                        <rect
                            x="80"
                            y="35"
                            width="35"
                            height="30"
                            fill="#d4d4d8"
                            stroke="#64748b"
                            strokeWidth="2"
                            rx="1"
                        />

                        {/* Connection between main and extension */}
                        <rect x="78" y="42" width="4" height="16" fill="#e2e8f0" />

                        {/* Room Labels */}
                        <text x="35" y="45" fontSize="6" fill="#64748b" textAnchor="middle">Living</text>
                        <text x="65" y="45" fontSize="6" fill="#64748b" textAnchor="middle">Kitchen</text>
                        <text x="50" y="67" fontSize="6" fill="#64748b" textAnchor="middle">Entry</text>
                        <text x="97" y="52" fontSize="6" fill="#64748b" textAnchor="middle">Extension</text>

                        {/* North Arrow */}
                        <g transform="translate(125, 15)">
                            <circle cx="0" cy="0" r="8" fill="white" stroke="#64748b" strokeWidth="1" />
                            <polygon points="0,-6 2,2 0,0 -2,2" fill="#2563eb" />
                            <text y="3" fontSize="5" fill="#64748b" textAnchor="middle">N</text>
                        </g>

                        {/* Scale Indicator */}
                        <g transform="translate(10, 90)">
                            <line x1="0" y1="0" x2="20" y2="0" stroke="#64748b" strokeWidth="1" />
                            <line x1="0" y1="-2" x2="0" y2="2" stroke="#64748b" strokeWidth="1" />
                            <line x1="20" y1="-2" x2="20" y2="2" stroke="#64748b" strokeWidth="1" />
                            <text x="10" y="8" fontSize="5" fill="#64748b" textAnchor="middle">5m</text>
                        </g>
                    </svg>
                </div>

                {/* Floor Selector */}
                <div style={{
                    display: "flex",
                    borderTop: "1px solid var(--border)",
                    background: "var(--card)"
                }}>
                    <button style={{
                        flex: 1,
                        padding: "0.4rem",
                        fontSize: "0.65rem",
                        fontWeight: "600",
                        background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                        color: "white",
                        border: "none",
                        cursor: "pointer"
                    }}>
                        Ground
                    </button>
                    <button style={{
                        flex: 1,
                        padding: "0.4rem",
                        fontSize: "0.65rem",
                        fontWeight: "500",
                        background: "transparent",
                        color: "var(--muted-foreground)",
                        border: "none",
                        borderLeft: "1px solid var(--border)",
                        cursor: "pointer"
                    }}>
                        Floor 1
                    </button>
                </div>
            </div>
        </div>
    );
}

// Loading spinner for 3D canvas
function Loader() {
    return (
        <div style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #f8fafc, #e2e8f0)"
        }}>
            <div className="spinner"></div>
        </div>
    );
}

// Annotation Pin Component (overlay)
interface AnnotationPin {
    id: number;
    text: string;
    author: string;
    time: string;
    synced: boolean;
}

export default function ViewerPage() {
    const params = useParams();
    const [activeTool, setActiveTool] = useState("orbit");
    const [annotations, setAnnotations] = useState<AnnotationPin[]>([
        { id: 1, text: "Check window alignment on east facade", author: "John Doe", time: "2 hours ago", synced: true },
        { id: 2, text: "Door width needs to meet accessibility standards", author: "Jane Smith", time: "1 day ago", synced: true },
        { id: 3, text: "Consider adding skylights to the extension", author: "You", time: "Just now", synced: false }
    ]);
    const [isOnline, setIsOnline] = useState(true);
    const [showShareModal, setShowShareModal] = useState(false);
    const [showExportModal, setShowExportModal] = useState(false);
    const [showAnnotationForm, setShowAnnotationForm] = useState(false);
    const [newAnnotation, setNewAnnotation] = useState("");
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Generated floor plan state
    const [generatedFloorPlan, setGeneratedFloorPlan] = useState<FloorPlan | null>(null);
    const isGeneratedModel = params.id === "generated";

    // Load generated floor plan from localStorage
    useEffect(() => {
        if (isGeneratedModel) {
            const savedPlan = localStorage.getItem("generatedFloorPlan");
            console.log("Loading generated floor plan:", savedPlan ? "Found data" : "No data found");
            if (savedPlan) {
                try {
                    const parsed = JSON.parse(savedPlan);
                    console.log("Parsed floor plan:", {
                        wallCount: parsed.walls?.length || 0,
                        doorCount: parsed.doors?.length || 0,
                        windowCount: parsed.windows?.length || 0,
                        scale: parsed.scale
                    });
                    setGeneratedFloorPlan(parsed);
                } catch (e) {
                    console.error("Failed to parse floor plan:", e);
                }
            }
        }
    }, [isGeneratedModel]);

    const tools = [
        { id: "orbit", icon: <RotateCcw size={20} />, label: "Orbit" },
        { id: "pan", icon: <Hand size={20} />, label: "Pan" },
        { id: "zoom", icon: <ZoomIn size={20} />, label: "Zoom" },
        { id: "annotate", icon: <MessageSquare size={20} />, label: "Annotate" },
        { id: "screenshot", icon: <Camera size={20} />, label: "Screenshot" }
    ];

    const handleScreenshot = () => {
        const canvas = document.querySelector("canvas");
        if (canvas) {
            const link = document.createElement("a");
            link.download = "archionview-screenshot.png";
            link.href = canvas.toDataURL("image/png");
            link.click();
        }
    };

    const handleAddAnnotation = () => {
        if (newAnnotation.trim()) {
            setAnnotations([
                ...annotations,
                {
                    id: annotations.length + 1,
                    text: newAnnotation,
                    author: "You",
                    time: "Just now",
                    synced: isOnline
                }
            ]);
            setNewAnnotation("");
            setShowAnnotationForm(false);
        }
    };

    return (
        <div style={{ height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            {/* Top Bar */}
            <header style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0.75rem 1.5rem",
                borderBottom: "1px solid var(--border)",
                background: "var(--card)",
                zIndex: 10
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <Link
                        href="/dashboard"
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            color: "var(--muted-foreground)",
                            textDecoration: "none"
                        }}
                    >
                        <ArrowLeft size={20} />
                    </Link>

                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <div style={{
                            width: "36px",
                            height: "36px",
                            background: "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
                            borderRadius: "0.5rem",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center"
                        }}>
                            <Building2 color="white" size={20} />
                        </div>
                        <div>
                            <h1 style={{ fontSize: "1rem", fontWeight: "600" }}>Modern Villa Design</h1>
                            <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>Last edited 2 hours ago</p>
                        </div>
                    </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                    {/* Connection Status */}
                    <button
                        className="btn btn-ghost"
                        style={{ padding: "0.5rem" }}
                        onClick={() => setIsOnline(!isOnline)}
                    >
                        {isOnline ? (
                            <><Wifi size={18} color="#22c55e" /> <span style={{ fontSize: "0.75rem", color: "#22c55e" }}>Online</span></>
                        ) : (
                            <><WifiOff size={18} color="#f59e0b" /> <span style={{ fontSize: "0.75rem", color: "#f59e0b" }}>Offline</span></>
                        )}
                    </button>

                    <button className="btn btn-secondary" onClick={() => setShowExportModal(true)}>
                        <Download size={18} />
                        Export
                    </button>

                    <button className="btn btn-primary" onClick={() => setShowShareModal(true)}>
                        <Share2 size={18} />
                        Share
                    </button>

                    <div style={{
                        width: "36px",
                        height: "36px",
                        background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer"
                    }}>
                        <User size={18} color="white" />
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
                {/* Left Tool Panel */}
                <aside style={{
                    width: "64px",
                    padding: "1rem 0.75rem",
                    borderRight: "1px solid var(--border)",
                    background: "var(--card)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "0.5rem"
                }}>
                    {tools.map((tool) => (
                        <button
                            key={tool.id}
                            className={`tool-btn ${activeTool === tool.id ? "active" : ""}`}
                            onClick={() => {
                                setActiveTool(tool.id);
                                if (tool.id === "screenshot") handleScreenshot();
                                if (tool.id === "annotate") setShowAnnotationForm(true);
                            }}
                            title={tool.label}
                        >
                            {tool.icon}
                        </button>
                    ))}

                    <div style={{ flex: 1 }} />

                    <button className="tool-btn" title="Fullscreen">
                        <Maximize2 size={20} />
                    </button>
                </aside>

                {/* 3D Canvas */}
                <main style={{ flex: 1, position: "relative", background: "linear-gradient(135deg, #f8fafc, #e2e8f0)" }}>
                    <Suspense fallback={<Loader />}>
                        <Canvas ref={canvasRef} shadows>
                            <PerspectiveCamera makeDefault position={[8, 6, 8]} />
                            <ambientLight intensity={0.5} />
                            <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
                            {/* Render generated floor plan or default building */}
                            {isGeneratedModel ? (
                                generatedFloorPlan ? (
                                    <FloorPlan3DModel floorPlan={generatedFloorPlan} />
                                ) : (
                                    /* Show placeholder while loading or if no data */
                                    <mesh position={[0, 1, 0]}>
                                        <boxGeometry args={[2, 2, 2]} />
                                        <meshStandardMaterial color="#f59e0b" />
                                    </mesh>
                                )
                            ) : (
                                <BuildingModel />
                            )}
                            <OrbitControls
                                enablePan={activeTool === "pan" || activeTool === "orbit"}
                                enableZoom={true}
                                enableRotate={activeTool === "orbit"}
                            />
                            <Grid
                                infiniteGrid
                                cellSize={1}
                                cellThickness={0.5}
                                sectionSize={5}
                                sectionThickness={1}
                                fadeDistance={30}
                                cellColor="#cbd5e1"
                                sectionColor="#94a3b8"
                            />
                            <Environment preset="city" />
                        </Canvas>
                    </Suspense>

                    {/* 2D Floor Plan Mini-Map */}
                    <FloorPlanMiniMap />

                    {/* View Mode Indicator */}
                    <div style={{
                        position: "absolute",
                        top: "1rem",
                        left: "1rem",
                        background: "var(--card)",
                        padding: "0.5rem 1rem",
                        borderRadius: "0.5rem",
                        fontSize: "0.875rem",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                    }}>
                        <Move3D size={16} />
                        {activeTool.charAt(0).toUpperCase() + activeTool.slice(1)} Mode
                    </div>

                    {/* Offline Banner */}
                    {!isOnline && (
                        <div style={{
                            position: "absolute",
                            top: "12rem",
                            right: "1rem",
                            background: "#fef3c7",
                            color: "#92400e",
                            padding: "0.75rem 1rem",
                            borderRadius: "0.5rem",
                            fontSize: "0.875rem",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                        }}>
                            <WifiOff size={16} />
                            Working Offline - Changes will sync when reconnected
                        </div>
                    )}
                </main>

                {/* Right Annotation Panel */}
                <aside style={{
                    width: "320px",
                    borderLeft: "1px solid var(--border)",
                    background: "var(--card)",
                    display: "flex",
                    flexDirection: "column"
                }}>
                    <div style={{
                        padding: "1rem",
                        borderBottom: "1px solid var(--border)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between"
                    }}>
                        <h2 style={{ fontSize: "1rem", fontWeight: "600" }}>Annotations</h2>
                        <span className="badge badge-view">{annotations.length}</span>
                    </div>

                    <div style={{ flex: 1, overflow: "auto", padding: "1rem" }}>
                        {annotations.map((annotation) => (
                            <div
                                key={annotation.id}
                                style={{
                                    padding: "1rem",
                                    background: "var(--secondary)",
                                    borderRadius: "0.5rem",
                                    marginBottom: "0.75rem"
                                }}
                            >
                                <div style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    marginBottom: "0.5rem"
                                }}>
                                    <span style={{ fontWeight: "500", fontSize: "0.875rem" }}>
                                        #{annotation.id}
                                    </span>
                                    <span className={`badge ${annotation.synced ? "badge-synced" : "badge-pending"}`}>
                                        {annotation.synced ? "Synced" : "Pending"}
                                    </span>
                                </div>
                                <p style={{ fontSize: "0.875rem", marginBottom: "0.75rem" }}>
                                    {annotation.text}
                                </p>
                                <div style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    fontSize: "0.75rem",
                                    color: "var(--muted-foreground)"
                                }}>
                                    <span>{annotation.author}</span>
                                    <span>{annotation.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Add Annotation Form */}
                    {showAnnotationForm && (
                        <div style={{
                            padding: "1rem",
                            borderTop: "1px solid var(--border)",
                            background: "var(--secondary)"
                        }}>
                            <div style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                marginBottom: "0.75rem"
                            }}>
                                <span style={{ fontWeight: "500", fontSize: "0.875rem" }}>New Annotation</span>
                                <button
                                    style={{ background: "none", border: "none", cursor: "pointer" }}
                                    onClick={() => setShowAnnotationForm(false)}
                                >
                                    <X size={16} />
                                </button>
                            </div>
                            <textarea
                                className="input"
                                placeholder="Enter your annotation..."
                                value={newAnnotation}
                                onChange={(e) => setNewAnnotation(e.target.value)}
                                style={{ minHeight: "80px", resize: "none", marginBottom: "0.75rem" }}
                            />
                            <button className="btn btn-primary" style={{ width: "100%" }} onClick={handleAddAnnotation}>
                                Add Annotation
                            </button>
                        </div>
                    )}

                    {/* Sync Status */}
                    <div style={{
                        padding: "1rem",
                        borderTop: "1px solid var(--border)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                        fontSize: "0.75rem",
                        color: "var(--muted-foreground)"
                    }}>
                        <div className={`status-dot ${isOnline ? "status-online" : "status-offline"}`} />
                        {isOnline ? "All changes synced" : "Changes pending sync"}
                    </div>
                </aside>
            </div>

            {/* Share Modal */}
            {showShareModal && (
                <div className="modal-backdrop" onClick={() => setShowShareModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()} style={{ maxWidth: "400px" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
                            <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Share Project</h3>
                            <button style={{ background: "none", border: "none", cursor: "pointer" }} onClick={() => setShowShareModal(false)}>
                                <X size={20} />
                            </button>
                        </div>

                        <div style={{ marginBottom: "1.5rem" }}>
                            <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", fontWeight: "500" }}>
                                Share Link
                            </label>
                            <div style={{ display: "flex", gap: "0.5rem" }}>
                                <input
                                    type="text"
                                    className="input"
                                    value="https://archionview.app/share/abc123xyz"
                                    readOnly
                                />
                                <button className="btn btn-secondary">Copy</button>
                            </div>
                        </div>

                        <div style={{ marginBottom: "1.5rem" }}>
                            <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", fontWeight: "500" }}>
                                Access Level
                            </label>
                            <select className="input" defaultValue="view">
                                <option value="view">View Only</option>
                                <option value="comment">Can Comment</option>
                                <option value="admin">Full Access</option>
                            </select>
                        </div>

                        <div style={{ marginBottom: "1.5rem" }}>
                            <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.875rem", fontWeight: "500" }}>
                                Link Expiry
                            </label>
                            <select className="input" defaultValue="7days">
                                <option value="1day">1 Day</option>
                                <option value="7days">7 Days</option>
                                <option value="30days">30 Days</option>
                                <option value="never">Never</option>
                            </select>
                        </div>

                        <div style={{
                            padding: "0.75rem",
                            background: "var(--secondary)",
                            borderRadius: "0.5rem",
                            fontSize: "0.75rem",
                            color: "var(--muted-foreground)",
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem"
                        }}>
                            <Eye size={14} />
                            Shared views will display a watermark
                        </div>
                    </div>
                </div>
            )}

            {/* Export Modal */}
            {showExportModal && (
                <div className="modal-backdrop" onClick={() => setShowExportModal(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" }}>
                            <h3 style={{ fontSize: "1.25rem", fontWeight: "600" }}>Export Model</h3>
                            <button style={{ background: "none", border: "none", cursor: "pointer" }} onClick={() => setShowExportModal(false)}>
                                <X size={20} />
                            </button>
                        </div>

                        <div style={{ marginBottom: "1.5rem" }}>
                            <label style={{ display: "block", marginBottom: "0.75rem", fontSize: "0.875rem", fontWeight: "500" }}>
                                Export Format
                            </label>
                            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                                {["GLTF", "OBJ", "FBX"].map((format) => (
                                    <label
                                        key={format}
                                        style={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "0.75rem",
                                            padding: "0.75rem 1rem",
                                            background: "var(--secondary)",
                                            borderRadius: "0.5rem",
                                            cursor: "pointer"
                                        }}
                                    >
                                        <input type="radio" name="format" defaultChecked={format === "GLTF"} />
                                        <span>{format}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        <div style={{ display: "flex", gap: "1rem" }}>
                            <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => setShowExportModal(false)}>
                                Cancel
                            </button>
                            <button className="btn btn-primary" style={{ flex: 1 }}>
                                <Download size={18} />
                                Export
                            </button>
                        </div>

                        <p style={{
                            marginTop: "1rem",
                            padding: "0.75rem",
                            background: "var(--secondary)",
                            borderRadius: "0.5rem",
                            fontSize: "0.75rem",
                            color: "var(--muted-foreground)",
                            textAlign: "center"
                        }}>
                            Note: Model conversion is queued and may take a few moments.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
