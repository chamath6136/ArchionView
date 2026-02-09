"use client";

import { useMemo } from "react";
import { FloorPlan, Wall, Door, Window as FloorWindow } from "@/types/floorPlanTypes";

interface FloorPlan3DModelProps {
    floorPlan: FloorPlan;
}

// Main 3D Model Component
export default function FloorPlan3DModel({ floorPlan }: FloorPlan3DModelProps) {
    const scale = floorPlan.scale || 50;

    // Calculate center point of all walls to center the model at origin
    const { centerX, centerZ, maxSize } = useMemo(() => {
        if (floorPlan.walls.length === 0) {
            return { centerX: 0, centerZ: 0, maxSize: 10 };
        }

        let minX = Infinity, maxX = -Infinity;
        let minZ = Infinity, maxZ = -Infinity;

        floorPlan.walls.forEach(wall => {
            const startX = wall.start.x / scale;
            const startZ = wall.start.y / scale;
            const endX = wall.end.x / scale;
            const endZ = wall.end.y / scale;

            minX = Math.min(minX, startX, endX);
            maxX = Math.max(maxX, startX, endX);
            minZ = Math.min(minZ, startZ, endZ);
            maxZ = Math.max(maxZ, startZ, endZ);
        });

        return {
            centerX: (minX + maxX) / 2,
            centerZ: (minZ + maxZ) / 2,
            maxSize: Math.max(maxX - minX, maxZ - minZ, 5)
        };
    }, [floorPlan.walls, scale]);

    // Convert wall to 3D mesh (centered at origin)
    const renderWall = (wall: Wall) => {
        const startX = wall.start.x / scale - centerX;
        const startZ = wall.start.y / scale - centerZ;
        const endX = wall.end.x / scale - centerX;
        const endZ = wall.end.y / scale - centerZ;

        const dx = endX - startX;
        const dz = endZ - startZ;
        const length = Math.sqrt(dx * dx + dz * dz);

        // Skip walls with zero length
        if (length < 0.01) return null;

        const angle = Math.atan2(dz, dx);
        const height = (wall.height || 140) / scale;
        const thickness = Math.max((wall.thickness || 7.5) / scale, 0.1);

        const midX = startX + dx / 2;
        const midZ = startZ + dz / 2;

        return (
            <mesh
                key={wall.id}
                position={[midX, height / 2, midZ]}
                rotation={[0, -angle, 0]}
                castShadow
                receiveShadow
            >
                <boxGeometry args={[length, height, thickness]} />
                <meshStandardMaterial color={wall.material?.color || "#94a3b8"} />
            </mesh>
        );
    };

    // Render door
    const renderDoor = (door: Door) => {
        const x = door.position.x / scale - centerX;
        const z = door.position.y / scale - centerZ;
        const width = (door.width || 50) / scale;
        const height = (door.height || 100) / scale;

        return (
            <group key={door.id} position={[x, height / 2, z]} rotation={[0, (door.rotation * Math.PI) / 180, 0]}>
                <mesh castShadow>
                    <boxGeometry args={[width, height, 0.1]} />
                    <meshStandardMaterial color={door.material?.color || "#92400e"} />
                </mesh>
                <mesh position={[width / 2 - 0.1, 0, 0.06]}>
                    <sphereGeometry args={[0.05]} />
                    <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
                </mesh>
            </group>
        );
    };

    // Render window
    const renderWindow = (win: FloorWindow) => {
        const x = win.position.x / scale - centerX;
        const z = win.position.y / scale - centerZ;
        const width = (win.width || 60) / scale;
        const height = (win.height || 60) / scale;
        const sillHeight = (win.sillHeight || 50) / scale;

        return (
            <group key={win.id} position={[x, sillHeight + height / 2, z]} rotation={[0, (win.rotation * Math.PI) / 180, 0]}>
                <mesh>
                    <boxGeometry args={[width, height, 0.08]} />
                    <meshStandardMaterial color="#f8fafc" />
                </mesh>
                <mesh position={[0, 0, 0.01]}>
                    <boxGeometry args={[width - 0.05, height - 0.05, 0.02]} />
                    <meshStandardMaterial color="#93c5fd" transparent opacity={0.6} />
                </mesh>
            </group>
        );
    };

    return (
        <group>
            {/* Ground Plane - centered at origin */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
                <planeGeometry args={[maxSize * 2 + 10, maxSize * 2 + 10]} />
                <meshStandardMaterial color="#e2e8f0" />
            </mesh>

            {/* Walls */}
            {floorPlan.walls.map(wall => renderWall(wall))}

            {/* Doors */}
            {floorPlan.doors.map(door => renderDoor(door))}

            {/* Windows */}
            {floorPlan.windows.map(win => renderWindow(win))}

            {/* Debug: Origin marker (red box at 0,0,0) */}
            <mesh position={[0, 0.1, 0]}>
                <boxGeometry args={[0.2, 0.2, 0.2]} />
                <meshStandardMaterial color="#ef4444" />
            </mesh>
        </group>
    );
}
