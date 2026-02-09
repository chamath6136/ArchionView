// Floor Plan Types for 2D to 3D Generation

export interface Point {
    x: number;
    y: number;
}

export interface Wall {
    id: string;
    start: Point;
    end: Point;
    height: number;
    thickness: number;
    material: MaterialType;
}

export interface Door {
    id: string;
    position: Point;
    width: number;
    height: number;
    rotation: number; // degrees
    type: 'single' | 'double' | 'sliding' | 'french';
    material: MaterialType;
}

export interface Window {
    id: string;
    position: Point;
    width: number;
    height: number;
    sillHeight: number;
    rotation: number;
    type: 'single' | 'double' | 'bay' | 'skylight';
}

export interface Room {
    id: string;
    name: string;
    points: Point[];
    floorMaterial: MaterialType;
    ceilingHeight: number;
}

export interface MaterialType {
    id: string;
    name: string;
    color: string;
    texture?: string;
}

export interface FloorPlan {
    id: string;
    name: string;
    uploadedImage?: string; // Base64 image used in editor background
    previewImage?: string;  // Base64 image for 2D mini-map in viewer
    walls: Wall[];
    doors: Door[];
    windows: Window[];
    rooms: Room[];
    scale: number; // pixels per meter
    createdAt: Date;
    updatedAt: Date;
}

export interface EditorTool {
    id: 'select' | 'wall' | 'door' | 'window' | 'room' | 'delete' | 'pan';
    name: string;
    icon: string;
}

export interface EditorState {
    activeTool: EditorTool['id'];
    selectedElementId: string | null;
    zoom: number;
    panOffset: Point;
    isDrawing: boolean;
    drawingPoints: Point[];
}

// Material Presets
export const MATERIAL_PRESETS: MaterialType[] = [
    { id: 'concrete', name: 'Concrete', color: '#94a3b8' },
    { id: 'brick', name: 'Brick', color: '#b45309' },
    { id: 'wood', name: 'Wood', color: '#a16207' },
    { id: 'glass', name: 'Glass', color: '#93c5fd' },
    { id: 'marble', name: 'Marble', color: '#e2e8f0' },
    { id: 'tile', name: 'Tile', color: '#cbd5e1' },
    { id: 'hardwood', name: 'Hardwood', color: '#78350f' },
    { id: 'carpet', name: 'Carpet', color: '#6b7280' },
    { id: 'vinyl', name: 'Vinyl', color: '#d1d5db' },
];

// Default values
export const DEFAULT_WALL_HEIGHT = 3; // meters
export const DEFAULT_WALL_THICKNESS = 0.15; // meters
export const DEFAULT_DOOR_WIDTH = 0.9; // meters
export const DEFAULT_DOOR_HEIGHT = 2.1; // meters
export const DEFAULT_WINDOW_WIDTH = 1.2; // meters
export const DEFAULT_WINDOW_HEIGHT = 1.4; // meters
export const DEFAULT_WINDOW_SILL_HEIGHT = 0.9; // meters
