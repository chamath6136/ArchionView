"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Grid, PerspectiveCamera } from "@react-three/drei";
import { Suspense, useState, useRef } from "react";
import Link from "next/link";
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
                            <BuildingModel />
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
                            top: "1rem",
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
