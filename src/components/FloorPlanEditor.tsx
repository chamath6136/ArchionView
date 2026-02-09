"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import {
    Point,
    Wall,
    Door,
    Window as FloorWindow,
    Room,
    FloorPlan,
    MaterialType,
    EditorState,
    MATERIAL_PRESETS,
    DEFAULT_WALL_HEIGHT,
    DEFAULT_WALL_THICKNESS,
    DEFAULT_DOOR_WIDTH,
    DEFAULT_DOOR_HEIGHT,
    DEFAULT_WINDOW_WIDTH,
    DEFAULT_WINDOW_HEIGHT,
    DEFAULT_WINDOW_SILL_HEIGHT,
} from "@/types/floorPlanTypes";
import { detectWallsFromImage } from "@/lib/floorPlanProcessor";
import {
    MousePointer2,
    Square,
    DoorOpen,
    Grid3X3,
    Trash2,
    Hand,
    Undo2,
    Redo2,
    ZoomIn,
    ZoomOut,
    Palette,
    Layers,
    Move,
    Wand2,
    Loader2,
} from "lucide-react";

interface FloorPlanEditorProps {
    backgroundImage?: string;
    initialFloorPlan?: FloorPlan;
    onSave?: (floorPlan: FloorPlan) => void;
    onGenerate3D?: (floorPlan: FloorPlan) => void;
}

// Generate unique ID
const generateId = () => Math.random().toString(36).substring(2, 11);

export default function FloorPlanEditor({
    backgroundImage,
    initialFloorPlan,
    onSave,
    onGenerate3D,
}: FloorPlanEditorProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Floor Plan State
    const [walls, setWalls] = useState<Wall[]>(initialFloorPlan?.walls || []);
    const [doors, setDoors] = useState<Door[]>(initialFloorPlan?.doors || []);
    const [windows, setWindows] = useState<FloorWindow[]>(initialFloorPlan?.windows || []);
    const [rooms, setRooms] = useState<Room[]>(initialFloorPlan?.rooms || []);

    // Editor State
    const [editorState, setEditorState] = useState<EditorState>({
        activeTool: "select",
        selectedElementId: null,
        zoom: 1,
        panOffset: { x: 0, y: 0 },
        isDrawing: false,
        drawingPoints: [],
    });

    // History for Undo/Redo
    const [history, setHistory] = useState<{ walls: Wall[]; doors: Door[]; windows: FloorWindow[]; rooms: Room[] }[]>([]);
    const [historyIndex, setHistoryIndex] = useState(-1);

    // Selected Material
    const [selectedMaterial, setSelectedMaterial] = useState<MaterialType>(MATERIAL_PRESETS[0]);

    // Drawing state
    const [drawStart, setDrawStart] = useState<Point | null>(null);
    const [mousePos, setMousePos] = useState<Point>({ x: 0, y: 0 });

    // Background image
    const [bgImage, setBgImage] = useState<HTMLImageElement | null>(null);

    // Auto-detect state
    const [isDetecting, setIsDetecting] = useState(false);

    // Load background image
    useEffect(() => {
        if (backgroundImage) {
            const img = new Image();
            img.onload = () => setBgImage(img);
            img.src = backgroundImage;
        }
    }, [backgroundImage]);

    // Save to history
    const saveToHistory = useCallback(() => {
        const newHistory = history.slice(0, historyIndex + 1);
        newHistory.push({ walls: [...walls], doors: [...doors], windows: [...windows], rooms: [...rooms] });
        setHistory(newHistory);
        setHistoryIndex(newHistory.length - 1);
    }, [history, historyIndex, walls, doors, windows, rooms]);

    // Undo
    const handleUndo = useCallback(() => {
        if (historyIndex > 0) {
            const prevState = history[historyIndex - 1];
            setWalls(prevState.walls);
            setDoors(prevState.doors);
            setWindows(prevState.windows);
            setRooms(prevState.rooms);
            setHistoryIndex(historyIndex - 1);
        }
    }, [history, historyIndex]);

    // Redo
    const handleRedo = useCallback(() => {
        if (historyIndex < history.length - 1) {
            const nextState = history[historyIndex + 1];
            setWalls(nextState.walls);
            setDoors(nextState.doors);
            setWindows(nextState.windows);
            setRooms(nextState.rooms);
            setHistoryIndex(historyIndex + 1);
        }
    }, [history, historyIndex]);

    // Get canvas coordinates
    const getCanvasCoords = useCallback((e: React.MouseEvent<HTMLCanvasElement>): Point => {
        const canvas = canvasRef.current;
        if (!canvas) return { x: 0, y: 0 };
        const rect = canvas.getBoundingClientRect();
        return {
            x: (e.clientX - rect.left - editorState.panOffset.x) / editorState.zoom,
            y: (e.clientY - rect.top - editorState.panOffset.y) / editorState.zoom,
        };
    }, [editorState.panOffset, editorState.zoom]);

    // Handle mouse down
    const handleMouseDown = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
        const pos = getCanvasCoords(e);

        if (editorState.activeTool === "wall") {
            setDrawStart(pos);
            setEditorState(prev => ({ ...prev, isDrawing: true }));
        } else if (editorState.activeTool === "door") {
            const newDoor: Door = {
                id: generateId(),
                position: pos,
                width: DEFAULT_DOOR_WIDTH * 50, // Scale for canvas
                height: DEFAULT_DOOR_HEIGHT * 50,
                rotation: 0,
                type: "single",
                material: selectedMaterial,
            };
            setDoors([...doors, newDoor]);
            saveToHistory();
        } else if (editorState.activeTool === "window") {
            const newWindow: FloorWindow = {
                id: generateId(),
                position: pos,
                width: DEFAULT_WINDOW_WIDTH * 50,
                height: DEFAULT_WINDOW_HEIGHT * 50,
                sillHeight: DEFAULT_WINDOW_SILL_HEIGHT * 50,
                rotation: 0,
                type: "single",
            };
            setWindows([...windows, newWindow]);
            saveToHistory();
        } else if (editorState.activeTool === "pan") {
            setDrawStart(pos);
            setEditorState(prev => ({ ...prev, isDrawing: true }));
        } else if (editorState.activeTool === "select") {
            // Check if clicking on any element
            const clickedWall = walls.find(wall => {
                const dx = wall.end.x - wall.start.x;
                const dy = wall.end.y - wall.start.y;
                const length = Math.sqrt(dx * dx + dy * dy);
                const t = Math.max(0, Math.min(1, ((pos.x - wall.start.x) * dx + (pos.y - wall.start.y) * dy) / (length * length)));
                const nearestX = wall.start.x + t * dx;
                const nearestY = wall.start.y + t * dy;
                const distance = Math.sqrt((pos.x - nearestX) ** 2 + (pos.y - nearestY) ** 2);
                return distance < 10;
            });

            if (clickedWall) {
                setEditorState(prev => ({ ...prev, selectedElementId: clickedWall.id }));
            } else {
                setEditorState(prev => ({ ...prev, selectedElementId: null }));
            }
        }
    }, [editorState.activeTool, getCanvasCoords, doors, windows, walls, selectedMaterial, saveToHistory]);

    // Handle mouse move
    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
        const pos = getCanvasCoords(e);
        setMousePos(pos);

        if (editorState.isDrawing && editorState.activeTool === "pan" && drawStart) {
            setEditorState(prev => ({
                ...prev,
                panOffset: {
                    x: prev.panOffset.x + (pos.x - drawStart.x) * editorState.zoom,
                    y: prev.panOffset.y + (pos.y - drawStart.y) * editorState.zoom,
                },
            }));
        }
    }, [editorState.isDrawing, editorState.activeTool, editorState.zoom, drawStart, getCanvasCoords]);

    // Handle mouse up
    const handleMouseUp = useCallback(() => {
        if (editorState.isDrawing && editorState.activeTool === "wall" && drawStart) {
            const newWall: Wall = {
                id: generateId(),
                start: drawStart,
                end: mousePos,
                height: DEFAULT_WALL_HEIGHT * 50,
                thickness: DEFAULT_WALL_THICKNESS * 50,
                material: selectedMaterial,
            };
            setWalls([...walls, newWall]);
            saveToHistory();
        }
        setDrawStart(null);
        setEditorState(prev => ({ ...prev, isDrawing: false }));
    }, [editorState.isDrawing, editorState.activeTool, drawStart, mousePos, walls, selectedMaterial, saveToHistory]);

    // Draw canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Apply transformations
        ctx.save();
        ctx.translate(editorState.panOffset.x, editorState.panOffset.y);
        ctx.scale(editorState.zoom, editorState.zoom);

        // Draw grid
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 0.5;
        const gridSize = 20;
        for (let x = 0; x < canvas.width / editorState.zoom; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height / editorState.zoom);
            ctx.stroke();
        }
        for (let y = 0; y < canvas.height / editorState.zoom; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width / editorState.zoom, y);
            ctx.stroke();
        }

        // Draw background image
        if (bgImage) {
            ctx.globalAlpha = 0.5;
            ctx.drawImage(bgImage, 0, 0, bgImage.width, bgImage.height);
            ctx.globalAlpha = 1;
        }

        // Draw walls
        walls.forEach(wall => {
            ctx.beginPath();
            ctx.moveTo(wall.start.x, wall.start.y);
            ctx.lineTo(wall.end.x, wall.end.y);
            ctx.strokeStyle = wall.material.color;
            ctx.lineWidth = wall.thickness;
            ctx.lineCap = "round";
            ctx.stroke();

            // Highlight selected
            if (wall.id === editorState.selectedElementId) {
                ctx.strokeStyle = "#2563eb";
                ctx.lineWidth = wall.thickness + 4;
                ctx.globalAlpha = 0.3;
                ctx.stroke();
                ctx.globalAlpha = 1;
            }
        });

        // Draw preview wall while drawing
        if (editorState.isDrawing && editorState.activeTool === "wall" && drawStart) {
            ctx.beginPath();
            ctx.moveTo(drawStart.x, drawStart.y);
            ctx.lineTo(mousePos.x, mousePos.y);
            ctx.strokeStyle = selectedMaterial.color;
            ctx.lineWidth = DEFAULT_WALL_THICKNESS * 50;
            ctx.setLineDash([5, 5]);
            ctx.stroke();
            ctx.setLineDash([]);
        }

        // Draw doors
        doors.forEach(door => {
            ctx.save();
            ctx.translate(door.position.x, door.position.y);
            ctx.rotate((door.rotation * Math.PI) / 180);

            // Door frame
            ctx.fillStyle = door.material.color;
            ctx.fillRect(-door.width / 2, -5, door.width, 10);

            // Door swing arc
            ctx.beginPath();
            ctx.arc(-door.width / 2, 0, door.width, 0, Math.PI / 2);
            ctx.strokeStyle = "#64748b";
            ctx.lineWidth = 1;
            ctx.setLineDash([3, 3]);
            ctx.stroke();
            ctx.setLineDash([]);

            ctx.restore();
        });

        // Draw windows
        windows.forEach(window => {
            ctx.save();
            ctx.translate(window.position.x, window.position.y);
            ctx.rotate((window.rotation * Math.PI) / 180);

            // Window frame
            ctx.fillStyle = "#93c5fd";
            ctx.fillRect(-window.width / 2, -3, window.width, 6);
            ctx.strokeStyle = "#60a5fa";
            ctx.lineWidth = 1;
            ctx.strokeRect(-window.width / 2, -3, window.width, 6);

            // Window panes
            ctx.beginPath();
            ctx.moveTo(0, -3);
            ctx.lineTo(0, 3);
            ctx.stroke();

            ctx.restore();
        });

        ctx.restore();
    }, [walls, doors, windows, rooms, bgImage, editorState, drawStart, mousePos, selectedMaterial]);

    // Resize canvas to container
    useEffect(() => {
        const resizeCanvas = () => {
            const canvas = canvasRef.current;
            const container = containerRef.current;
            if (canvas && container) {
                canvas.width = container.clientWidth;
                canvas.height = container.clientHeight;
            }
        };
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);
        return () => window.removeEventListener("resize", resizeCanvas);
    }, []);

    // Get current floor plan data
    const getFloorPlanData = (): FloorPlan => ({
        id: generateId(),
        name: "My Floor Plan",
        uploadedImage: backgroundImage,
        walls,
        doors,
        windows,
        rooms,
        scale: 50, // pixels per meter
        createdAt: new Date(),
        updatedAt: new Date(),
    });

    const tools = [
        { id: "select" as const, icon: <MousePointer2 size={18} />, label: "Select" },
        { id: "wall" as const, icon: <Square size={18} />, label: "Wall" },
        { id: "door" as const, icon: <DoorOpen size={18} />, label: "Door" },
        { id: "window" as const, icon: <Grid3X3 size={18} />, label: "Window" },
        { id: "pan" as const, icon: <Hand size={18} />, label: "Pan" },
        { id: "delete" as const, icon: <Trash2 size={18} />, label: "Delete" },
    ];

    return (
        <div style={{ display: "flex", height: "100%", flex: 1, minHeight: 0, background: "var(--background)" }}>
            {/* Left Toolbar */}
            <div style={{
                width: "60px",
                padding: "1rem 0.5rem",
                borderRight: "1px solid var(--border)",
                background: "var(--card)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.5rem",
            }}>
                {tools.map(tool => (
                    <button
                        key={tool.id}
                        className={`tool-btn ${editorState.activeTool === tool.id ? "active" : ""}`}
                        onClick={() => setEditorState(prev => ({ ...prev, activeTool: tool.id }))}
                        title={tool.label}
                    >
                        {tool.icon}
                    </button>
                ))}

                <div style={{ flex: 1 }} />

                {/* Undo/Redo */}
                <button className="tool-btn" onClick={handleUndo} title="Undo" disabled={historyIndex <= 0}>
                    <Undo2 size={18} />
                </button>
                <button className="tool-btn" onClick={handleRedo} title="Redo" disabled={historyIndex >= history.length - 1}>
                    <Redo2 size={18} />
                </button>

                <div style={{ height: "1rem" }} />

                {/* Zoom */}
                <button className="tool-btn" onClick={() => setEditorState(prev => ({ ...prev, zoom: Math.min(prev.zoom + 0.1, 3) }))} title="Zoom In">
                    <ZoomIn size={18} />
                </button>
                <button className="tool-btn" onClick={() => setEditorState(prev => ({ ...prev, zoom: Math.max(prev.zoom - 0.1, 0.2) }))} title="Zoom Out">
                    <ZoomOut size={18} />
                </button>
            </div>

            {/* Canvas Area */}
            <div ref={containerRef} style={{ flex: 1, position: "relative", overflow: "hidden" }}>
                <canvas
                    ref={canvasRef}
                    onMouseDown={handleMouseDown}
                    onMouseMove={handleMouseMove}
                    onMouseUp={handleMouseUp}
                    onMouseLeave={handleMouseUp}
                    style={{
                        cursor: editorState.activeTool === "pan" ? "grab" :
                            editorState.activeTool === "wall" ? "crosshair" : "default",
                    }}
                />

                {/* Tool indicator */}
                <div style={{
                    position: "absolute",
                    bottom: "1rem",
                    left: "1rem",
                    background: "var(--card)",
                    padding: "0.5rem 1rem",
                    borderRadius: "0.5rem",
                    fontSize: "0.75rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}>
                    <Move size={14} />
                    {tools.find(t => t.id === editorState.activeTool)?.label} Tool | Zoom: {Math.round(editorState.zoom * 100)}%
                </div>

                {/* Stats */}
                <div style={{
                    position: "absolute",
                    bottom: "1rem",
                    right: "1rem",
                    background: "var(--card)",
                    padding: "0.5rem 1rem",
                    borderRadius: "0.5rem",
                    fontSize: "0.75rem",
                    display: "flex",
                    gap: "1rem",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}>
                    <span>Walls: {walls.length}</span>
                    <span>Doors: {doors.length}</span>
                    <span>Windows: {windows.length}</span>
                </div>
            </div>

            {/* Right Panel - Materials */}
            <div style={{
                width: "220px",
                padding: "1rem",
                borderLeft: "1px solid var(--border)",
                background: "var(--card)",
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
            }}>
                <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                        <Palette size={16} />
                        <h3 style={{ fontSize: "0.875rem", fontWeight: "600" }}>Materials</h3>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.5rem" }}>
                        {MATERIAL_PRESETS.map(material => (
                            <button
                                key={material.id}
                                onClick={() => setSelectedMaterial(material)}
                                style={{
                                    width: "100%",
                                    aspectRatio: "1",
                                    background: material.color,
                                    border: selectedMaterial.id === material.id ? "3px solid #2563eb" : "2px solid var(--border)",
                                    borderRadius: "0.375rem",
                                    cursor: "pointer",
                                    transition: "all 0.2s",
                                }}
                                title={material.name}
                            />
                        ))}
                    </div>
                    <p style={{ fontSize: "0.75rem", color: "var(--muted-foreground)", marginTop: "0.5rem", textAlign: "center" }}>
                        {selectedMaterial.name}
                    </p>
                </div>

                <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.75rem" }}>
                        <Layers size={16} />
                        <h3 style={{ fontSize: "0.875rem", fontWeight: "600" }}>Elements</h3>
                    </div>
                    <div style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>
                        {walls.length === 0 && doors.length === 0 && windows.length === 0 ? (
                            <p>No elements yet. Start drawing!</p>
                        ) : (
                            <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                                {walls.map((wall, i) => (
                                    <div key={wall.id} style={{
                                        padding: "0.5rem",
                                        background: editorState.selectedElementId === wall.id ? "rgba(37, 99, 235, 0.1)" : "var(--secondary)",
                                        borderRadius: "0.25rem",
                                        cursor: "pointer",
                                    }} onClick={() => setEditorState(prev => ({ ...prev, selectedElementId: wall.id }))}>
                                        Wall {i + 1} - {wall.material.name}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div style={{ flex: 1 }} />

                {/* Actions */}
                {backgroundImage && (
                    <button
                        className="btn btn-ghost"
                        style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}
                        onClick={async () => {
                            setIsDetecting(true);
                            try {
                                const detected = await detectWallsFromImage(backgroundImage);
                                if (detected.length > 0) {
                                    setWalls(prev => [...prev, ...detected]);
                                    saveToHistory();
                                }
                            } catch (e) {
                                console.error("Wall detection failed:", e);
                            }
                            setIsDetecting(false);
                        }}
                        disabled={isDetecting}
                    >
                        {isDetecting ? <Loader2 size={16} className="animate-spin" /> : <Wand2 size={16} />}
                        {isDetecting ? "Detecting..." : "Auto-Detect Walls"}
                    </button>
                )}
                <button
                    className="btn btn-secondary"
                    style={{ width: "100%" }}
                    onClick={() => onSave?.(getFloorPlanData())}
                >
                    Save Floor Plan
                </button>
                <button
                    className="btn btn-primary"
                    style={{ width: "100%" }}
                    onClick={() => onGenerate3D?.(getFloorPlanData())}
                    disabled={walls.length === 0}
                >
                    Generate 3D Model
                </button>
            </div>
        </div>
    );
}
