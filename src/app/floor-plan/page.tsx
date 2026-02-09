"use client";

import { useState, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    ArrowLeft,
    Upload,
    FileImage,
    X,
    Check,
    Building2,
    Grid3X3,
    Sparkles,
    Info,
    FileCode,
} from "lucide-react";
import FloorPlanEditor from "@/components/FloorPlanEditor";
import { FloorPlan, Wall } from "@/types/floorPlanTypes";
import { parseSVGFloorPlan } from "@/lib/floorPlanProcessor";

type Step = "upload" | "edit" | "generate";

export default function FloorPlanPage() {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [currentStep, setCurrentStep] = useState<Step>("upload");
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [fileName, setFileName] = useState<string>("");
    const [isDragging, setIsDragging] = useState(false);
    const [floorPlanData, setFloorPlanData] = useState<FloorPlan | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);

    // SVG walls (if uploaded SVG)
    const [svgWalls, setSvgWalls] = useState<Wall[]>([]);
    const [isSvgFile, setIsSvgFile] = useState(false);

    // Handle file upload
    const handleFileSelect = useCallback((file: File) => {
        // Check if SVG file
        if (file.type === "image/svg+xml" || file.name.endsWith(".svg")) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const svgContent = e.target?.result as string;
                // Parse SVG for walls
                const walls = parseSVGFloorPlan(svgContent);
                setSvgWalls(walls);
                setIsSvgFile(true);
                // Also set as image for display
                setUploadedImage(`data:image/svg+xml;base64,${btoa(svgContent)}`);
                setFileName(file.name);
            };
            reader.readAsText(file);
        } else if (file.type.startsWith("image/")) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setUploadedImage(e.target?.result as string);
                setFileName(file.name);
                setIsSvgFile(false);
                setSvgWalls([]);
            };
            reader.readAsDataURL(file);
        }
    }, []);

    // Drag and drop handlers
    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileSelect(files[0]);
        }
    }, [handleFileSelect]);

    // Handle floor plan save
    const handleSave = useCallback((data: FloorPlan) => {
        setFloorPlanData(data);
        // Save to localStorage for persistence
        localStorage.setItem("savedFloorPlan", JSON.stringify(data));
    }, []);

    // Handle 3D generation
    const handleGenerate3D = useCallback((data: FloorPlan) => {
        // Add preview image for mini-map
        const dataWithPreview = {
            ...data,
            previewImage: uploadedImage || undefined,
        };
        setFloorPlanData(dataWithPreview);
        setIsGenerating(true);

        // Save to localStorage for the viewer page to access
        localStorage.setItem("generatedFloorPlan", JSON.stringify(dataWithPreview));

        // Simulate generation delay and navigate to viewer
        setTimeout(() => {
            router.push("/viewer/generated");
        }, 2000);
    }, [router, uploadedImage]);

    // Step indicator
    const steps = [
        { id: "upload" as const, label: "Upload", icon: <Upload size={16} /> },
        { id: "edit" as const, label: "Edit", icon: <Grid3X3 size={16} /> },
        { id: "generate" as const, label: "Generate", icon: <Sparkles size={16} /> },
    ];

    return (
        <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
            {/* Header */}
            <header style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "1rem 2rem",
                borderBottom: "1px solid var(--border)",
                background: "var(--card)",
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                    <Link href="/dashboard" style={{ color: "var(--muted-foreground)" }}>
                        <ArrowLeft size={20} />
                    </Link>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <div style={{
                            width: "40px",
                            height: "40px",
                            background: "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
                            borderRadius: "0.5rem",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}>
                            <Building2 color="white" size={22} />
                        </div>
                        <div>
                            <h1 style={{ fontSize: "1.125rem", fontWeight: "600" }}>Floor Plan Studio</h1>
                            <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>Upload, edit, and generate 3D models</p>
                        </div>
                    </div>
                </div>

                {/* Step Indicator */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    {steps.map((step, index) => (
                        <div key={step.id} style={{ display: "flex", alignItems: "center" }}>
                            <button
                                onClick={() => {
                                    if (step.id === "upload" || step.id === "edit") {
                                        setCurrentStep(step.id);
                                    }
                                }}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "0.5rem",
                                    padding: "0.5rem 1rem",
                                    borderRadius: "9999px",
                                    border: "none",
                                    background: currentStep === step.id
                                        ? "linear-gradient(135deg, #2563eb, #7c3aed)"
                                        : "var(--secondary)",
                                    color: currentStep === step.id ? "white" : "var(--muted-foreground)",
                                    fontSize: "0.875rem",
                                    fontWeight: "500",
                                    cursor: "pointer",
                                    transition: "all 0.2s",
                                }}
                            >
                                {step.icon}
                                {step.label}
                            </button>
                            {index < steps.length - 1 && (
                                <div style={{
                                    width: "2rem",
                                    height: "2px",
                                    background: "var(--border)",
                                    margin: "0 0.5rem",
                                }} />
                            )}
                        </div>
                    ))}
                </div>
            </header>

            {/* Main Content */}
            <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                {/* Upload Step */}
                {currentStep === "upload" && (
                    <div style={{
                        flex: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "2rem",
                    }}>
                        <div style={{
                            maxWidth: "600px",
                            width: "100%",
                        }}>
                            {!uploadedImage ? (
                                <>
                                    {/* Upload Zone */}
                                    <div
                                        onDragOver={handleDragOver}
                                        onDragLeave={handleDragLeave}
                                        onDrop={handleDrop}
                                        onClick={() => fileInputRef.current?.click()}
                                        style={{
                                            border: `2px dashed ${isDragging ? "#2563eb" : "var(--border)"}`,
                                            borderRadius: "1rem",
                                            padding: "4rem 2rem",
                                            textAlign: "center",
                                            cursor: "pointer",
                                            background: isDragging ? "rgba(37, 99, 235, 0.05)" : "var(--card)",
                                            transition: "all 0.2s",
                                        }}
                                    >
                                        <div style={{
                                            width: "80px",
                                            height: "80px",
                                            margin: "0 auto 1.5rem",
                                            background: "linear-gradient(135deg, rgba(37, 99, 235, 0.1), rgba(124, 58, 237, 0.1))",
                                            borderRadius: "50%",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                        }}>
                                            <Upload size={32} color="#7c3aed" />
                                        </div>
                                        <h2 style={{ fontSize: "1.25rem", fontWeight: "600", marginBottom: "0.5rem" }}>
                                            Upload Floor Plan
                                        </h2>
                                        <p style={{ color: "var(--muted-foreground)", marginBottom: "1rem" }}>
                                            Drag and drop your floor plan image, or click to browse
                                        </p>
                                        <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>
                                            Supports PNG, JPG, SVG (max 10MB)
                                        </p>
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept="image/*"
                                            style={{ display: "none" }}
                                            onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                                        />
                                    </div>

                                    {/* Tips */}
                                    <div style={{
                                        marginTop: "2rem",
                                        padding: "1rem",
                                        background: "rgba(37, 99, 235, 0.05)",
                                        borderRadius: "0.75rem",
                                        border: "1px solid rgba(37, 99, 235, 0.1)",
                                    }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                                            <Info size={16} color="#2563eb" />
                                            <span style={{ fontWeight: "600", fontSize: "0.875rem" }}>Tips for best results</span>
                                        </div>
                                        <ul style={{ fontSize: "0.875rem", color: "var(--muted-foreground)", paddingLeft: "1.5rem", lineHeight: "1.6" }}>
                                            <li>Use clear, high-resolution floor plan images</li>
                                            <li>Ensure walls are visible and not too faint</li>
                                            <li>You can draw over the image to define walls if needed</li>
                                        </ul>
                                    </div>

                                    {/* Skip Upload */}
                                    <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
                                        <button
                                            className="btn btn-ghost"
                                            onClick={() => setCurrentStep("edit")}
                                        >
                                            Skip upload and start from scratch
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    {/* Preview */}
                                    <div style={{
                                        position: "relative",
                                        borderRadius: "1rem",
                                        overflow: "hidden",
                                        background: "var(--card)",
                                        border: "1px solid var(--border)",
                                    }}>
                                        <img
                                            src={uploadedImage}
                                            alt="Floor plan preview"
                                            style={{
                                                width: "100%",
                                                maxHeight: "400px",
                                                objectFit: "contain",
                                            }}
                                        />
                                        <button
                                            onClick={() => {
                                                setUploadedImage(null);
                                                setFileName("");
                                            }}
                                            style={{
                                                position: "absolute",
                                                top: "1rem",
                                                right: "1rem",
                                                width: "32px",
                                                height: "32px",
                                                borderRadius: "50%",
                                                background: "rgba(0,0,0,0.5)",
                                                border: "none",
                                                color: "white",
                                                cursor: "pointer",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                            }}
                                        >
                                            <X size={16} />
                                        </button>
                                    </div>

                                    {/* File Info */}
                                    <div style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.75rem",
                                        padding: "1rem",
                                        background: "var(--secondary)",
                                        borderRadius: "0.5rem",
                                        marginTop: "1rem",
                                    }}>
                                        <FileImage size={20} />
                                        <span style={{ flex: 1, fontSize: "0.875rem" }}>{fileName}</span>
                                        <Check size={18} color="#22c55e" />
                                    </div>

                                    {/* Continue Button */}
                                    <button
                                        className="btn btn-primary"
                                        style={{ width: "100%", marginTop: "1.5rem", padding: "1rem" }}
                                        onClick={() => setCurrentStep("edit")}
                                    >
                                        Continue to Editor
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                )}

                {/* Edit Step */}
                {currentStep === "edit" && (
                    <div style={{ flex: 1, display: "flex", minHeight: 0 }}>
                        <FloorPlanEditor
                            backgroundImage={uploadedImage || undefined}
                            onSave={handleSave}
                            onGenerate3D={handleGenerate3D}
                        />
                    </div>
                )}

                {/* Generate Step / Loading */}
                {isGenerating && (
                    <div style={{
                        position: "fixed",
                        inset: 0,
                        background: "rgba(0,0,0,0.8)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 100,
                    }}>
                        <div style={{
                            background: "var(--card)",
                            padding: "3rem",
                            borderRadius: "1rem",
                            textAlign: "center",
                            maxWidth: "400px",
                        }}>
                            <div style={{
                                width: "80px",
                                height: "80px",
                                margin: "0 auto 1.5rem",
                                background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                animation: "pulse 2s infinite",
                            }}>
                                <Sparkles size={32} color="white" />
                            </div>
                            <h2 style={{ fontSize: "1.25rem", fontWeight: "600", marginBottom: "0.5rem" }}>
                                Generating 3D Model
                            </h2>
                            <p style={{ color: "var(--muted-foreground)" }}>
                                Converting your floor plan into a 3D model...
                            </p>
                            <div className="spinner" style={{ margin: "1.5rem auto 0" }} />
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
