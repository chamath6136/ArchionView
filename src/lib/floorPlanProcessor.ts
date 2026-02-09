"use client";

import { Point, Wall, MATERIAL_PRESETS, DEFAULT_WALL_HEIGHT, DEFAULT_WALL_THICKNESS } from "@/types/floorPlanTypes";

// Generate unique ID
const generateId = () => Math.random().toString(36).substring(2, 11);

/**
 * Floor Plan Processor - Handles image processing for wall detection
 * Uses Canvas API for basic edge detection (no external dependencies)
 */

export interface DetectedWall {
    start: Point;
    end: Point;
}

/**
 * Simple line detection using Canvas API
 * Detects horizontal and vertical lines from a floor plan image
 */
export async function detectWallsFromImage(
    imageData: string,
    sensitivity: number = 50
): Promise<Wall[]> {
    return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";

        img.onload = () => {
            // Create canvas for image processing
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            if (!ctx) {
                resolve([]);
                return;
            }

            // Scale down for faster processing
            const maxSize = 400;
            const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
            canvas.width = img.width * scale;
            canvas.height = img.height * scale;

            // Draw image
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

            // Get image data
            const imageDataObj = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageDataObj.data;

            // Convert to grayscale and detect edges
            const edges: boolean[][] = [];
            for (let y = 0; y < canvas.height; y++) {
                edges[y] = [];
                for (let x = 0; x < canvas.width; x++) {
                    const idx = (y * canvas.width + x) * 4;
                    const gray = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
                    // Simple threshold - dark pixels are likely walls
                    edges[y][x] = gray < sensitivity;
                }
            }

            // Detect horizontal and vertical line segments
            const walls = detectLineSegments(edges, canvas.width, canvas.height, scale);

            resolve(walls);
        };

        img.onerror = () => {
            console.error("Failed to load image for wall detection");
            resolve([]);
        };

        img.src = imageData;
    });
}

/**
 * Detect line segments from edge data
 */
function detectLineSegments(
    edges: boolean[][],
    width: number,
    height: number,
    imageScale: number
): Wall[] {
    const walls: Wall[] = [];
    const minLineLength = 20; // Minimum pixels for a valid wall
    const visited = new Set<string>();

    // Scan for horizontal lines
    for (let y = 0; y < height; y++) {
        let lineStart: number | null = null;
        for (let x = 0; x < width; x++) {
            const key = `${x},${y}`;
            if (edges[y][x] && !visited.has(key)) {
                if (lineStart === null) {
                    lineStart = x;
                }
            } else {
                if (lineStart !== null) {
                    const length = x - lineStart;
                    if (length >= minLineLength) {
                        walls.push(createWall(
                            lineStart / imageScale,
                            y / imageScale,
                            x / imageScale,
                            y / imageScale
                        ));
                        // Mark as visited
                        for (let i = lineStart; i < x; i++) {
                            visited.add(`${i},${y}`);
                        }
                    }
                    lineStart = null;
                }
            }
        }
    }

    // Scan for vertical lines
    for (let x = 0; x < width; x++) {
        let lineStart: number | null = null;
        for (let y = 0; y < height; y++) {
            const key = `${x},${y}`;
            if (edges[y][x] && !visited.has(key)) {
                if (lineStart === null) {
                    lineStart = y;
                }
            } else {
                if (lineStart !== null) {
                    const length = y - lineStart;
                    if (length >= minLineLength) {
                        walls.push(createWall(
                            x / imageScale,
                            lineStart / imageScale,
                            x / imageScale,
                            y / imageScale
                        ));
                    }
                    lineStart = null;
                }
            }
        }
    }

    return mergeNearbyWalls(walls);
}

/**
 * Create a wall object from coordinates
 */
function createWall(x1: number, y1: number, x2: number, y2: number): Wall {
    return {
        id: generateId(),
        start: { x: x1, y: y1 },
        end: { x: x2, y: y2 },
        height: DEFAULT_WALL_HEIGHT * 50,
        thickness: DEFAULT_WALL_THICKNESS * 50,
        material: MATERIAL_PRESETS[0], // Default concrete
    };
}

/**
 * Merge walls that are very close together
 */
function mergeNearbyWalls(walls: Wall[]): Wall[] {
    // Simple implementation - just return filtered walls
    // Could be enhanced to merge overlapping segments
    return walls.filter((wall, index) => {
        const dx = wall.end.x - wall.start.x;
        const dy = wall.end.y - wall.start.y;
        const length = Math.sqrt(dx * dx + dy * dy);
        return length > 15; // Filter out very short walls
    });
}

/**
 * Parse SVG file and extract wall segments
 */
export function parseSVGFloorPlan(svgString: string): Wall[] {
    const walls: Wall[] = [];

    try {
        const parser = new DOMParser();
        const doc = parser.parseFromString(svgString, "image/svg+xml");

        // Get viewBox for scaling
        const svgElement = doc.querySelector("svg");
        let viewBox = { x: 0, y: 0, width: 800, height: 600 };
        if (svgElement?.getAttribute("viewBox")) {
            const parts = svgElement.getAttribute("viewBox")!.split(/\s+|,/);
            if (parts.length === 4) {
                viewBox = {
                    x: parseFloat(parts[0]),
                    y: parseFloat(parts[1]),
                    width: parseFloat(parts[2]),
                    height: parseFloat(parts[3])
                };
            }
        }

        // Extract <line> elements
        doc.querySelectorAll("line").forEach(line => {
            const x1 = parseFloat(line.getAttribute("x1") || "0");
            const y1 = parseFloat(line.getAttribute("y1") || "0");
            const x2 = parseFloat(line.getAttribute("x2") || "0");
            const y2 = parseFloat(line.getAttribute("y2") || "0");

            walls.push(createWall(x1, y1, x2, y2));
        });

        // Extract <rect> elements (convert to 4 walls)
        doc.querySelectorAll("rect").forEach(rect => {
            const x = parseFloat(rect.getAttribute("x") || "0");
            const y = parseFloat(rect.getAttribute("y") || "0");
            const w = parseFloat(rect.getAttribute("width") || "0");
            const h = parseFloat(rect.getAttribute("height") || "0");

            // Top wall
            walls.push(createWall(x, y, x + w, y));
            // Right wall
            walls.push(createWall(x + w, y, x + w, y + h));
            // Bottom wall
            walls.push(createWall(x + w, y + h, x, y + h));
            // Left wall
            walls.push(createWall(x, y + h, x, y));
        });

        // Extract <polyline> and <polygon> elements
        doc.querySelectorAll("polyline, polygon").forEach(poly => {
            const pointsAttr = poly.getAttribute("points");
            if (!pointsAttr) return;

            const points = pointsAttr.trim().split(/\s+/).map(p => {
                const [x, y] = p.split(",").map(parseFloat);
                return { x, y };
            });

            for (let i = 0; i < points.length - 1; i++) {
                walls.push(createWall(
                    points[i].x,
                    points[i].y,
                    points[i + 1].x,
                    points[i + 1].y
                ));
            }

            // Close polygon
            if (poly.tagName === "polygon" && points.length > 2) {
                walls.push(createWall(
                    points[points.length - 1].x,
                    points[points.length - 1].y,
                    points[0].x,
                    points[0].y
                ));
            }
        });

        // Extract <path> elements (basic support for M/L commands)
        doc.querySelectorAll("path").forEach(path => {
            const d = path.getAttribute("d");
            if (!d) return;

            const pathWalls = parsePathData(d);
            walls.push(...pathWalls);
        });

    } catch (error) {
        console.error("Failed to parse SVG:", error);
    }

    return walls;
}

/**
 * Parse SVG path data (basic M/L/H/V support)
 */
function parsePathData(d: string): Wall[] {
    const walls: Wall[] = [];
    let currentX = 0;
    let currentY = 0;
    let startX = 0;
    let startY = 0;

    // Simple regex to extract commands
    const commands = d.match(/[MLHVZmlhvz][^MLHVZmlhvz]*/g) || [];

    for (const cmd of commands) {
        const type = cmd[0];
        const args = cmd.slice(1).trim().split(/[\s,]+/).filter(Boolean).map(parseFloat);

        switch (type) {
            case "M":
                currentX = args[0];
                currentY = args[1];
                startX = currentX;
                startY = currentY;
                break;
            case "m":
                currentX += args[0];
                currentY += args[1];
                startX = currentX;
                startY = currentY;
                break;
            case "L":
                walls.push(createWall(currentX, currentY, args[0], args[1]));
                currentX = args[0];
                currentY = args[1];
                break;
            case "l":
                walls.push(createWall(currentX, currentY, currentX + args[0], currentY + args[1]));
                currentX += args[0];
                currentY += args[1];
                break;
            case "H":
                walls.push(createWall(currentX, currentY, args[0], currentY));
                currentX = args[0];
                break;
            case "h":
                walls.push(createWall(currentX, currentY, currentX + args[0], currentY));
                currentX += args[0];
                break;
            case "V":
                walls.push(createWall(currentX, currentY, currentX, args[0]));
                currentY = args[0];
                break;
            case "v":
                walls.push(createWall(currentX, currentY, currentX, currentY + args[0]));
                currentY += args[0];
                break;
            case "Z":
            case "z":
                walls.push(createWall(currentX, currentY, startX, startY));
                currentX = startX;
                currentY = startY;
                break;
        }
    }

    return walls;
}
