"use client";

import { useMemo } from "react";
import { FloorPlan, Wall, Door, Window as FloorWindow } from "@/types/floorPlanTypes";
import * as THREE from "three";

interface FloorPlan3DModelProps {
    floorPlan: FloorPlan;
}

// Convert 2D point to 3D (swap Y for Z axis in 3D space)
const to3D = (x: number, y: number, scale: number): [number, number, number] => {
    return [x / scale, 0, y / scale];
};

// Wall 3D Component
function Wall3D({ wall, scale }: { wall: Wall; scale: number }) {
    const [startX, , startZ] = to3D(wall.start.x, wall.start.y, scale);
    const [endX, , endZ] = to3D(wall.end.x, wall.end.y, scale);

    const dx = endX - startX;
    const dz = endZ - startZ;
    const length = Math.sqrt(dx * dx + dz * dz);
    const angle = Math.atan2(dz, dx);

    const height = wall.height / scale;
    const thickness = wall.thickness / scale;

    const centerX = startX + dx / 2;
    const centerZ = startZ + dz / 2;

    return (
        <mesh
            position={[centerX, height / 2, centerZ]}
            rotation={[0, -angle, 0]}
        >
            <boxGeometry args={[length, height, thickness]} />
            <meshStandardMaterial color={wall.material.color} />
        </mesh>
    );
}

// Door 3D Component
function Door3D({ door, scale }: { door: Door; scale: number }) {
    const [x, , z] = to3D(door.position.x, door.position.y, scale);
    const width = door.width / scale;
    const height = door.height / scale;

    return (
        <group position={[x, height / 2, z]} rotation={[0, (door.rotation * Math.PI) / 180, 0]}>
            {/* Door Frame */}
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[width, height, 0.1]} />
                <meshStandardMaterial color={door.material.color} />
            </mesh>
            {/* Door Handle */}
            <mesh position={[width / 2 - 0.1, 0, 0.06]}>
                <sphereGeometry args={[0.03]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
            </mesh>
        </group>
    );
}

// Window 3D Component
function Window3D({ window: win, scale }: { window: FloorWindow; scale: number }) {
    const [x, , z] = to3D(win.position.x, win.position.y, scale);
    const width = win.width / scale;
    const height = win.height / scale;
    const sillHeight = win.sillHeight / scale;

    return (
        <group position={[x, sillHeight + height / 2, z]} rotation={[0, (win.rotation * Math.PI) / 180, 0]}>
            {/* Window Frame */}
            <mesh>
                <boxGeometry args={[width, height, 0.08]} />
                <meshStandardMaterial color="#f8fafc" />
            </mesh>
            {/* Glass */}
            <mesh position={[0, 0, 0.01]}>
                <boxGeometry args={[width - 0.05, height - 0.05, 0.02]} />
                <meshStandardMaterial color="#93c5fd" transparent opacity={0.6} />
            </mesh>
            {/* Window Dividers */}
            <mesh position={[0, 0, 0.05]}>
                <boxGeometry args={[0.02, height, 0.02]} />
                <meshStandardMaterial color="#e2e8f0" />
            </mesh>
            <mesh position={[0, 0, 0.05]}>
                <boxGeometry args={[width, 0.02, 0.02]} />
                <meshStandardMaterial color="#e2e8f0" />
            </mesh>
        </group>
    );
}

// Ground Plane
function Ground({ size }: { size: number }) {
    return (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[size / 2, 0, size / 2]} receiveShadow>
            <planeGeometry args={[size * 2, size * 2]} />
            <meshStandardMaterial color="#e2e8f0" />
        </mesh>
    );
}

// Main 3D Model Component
export default function FloorPlan3DModel({ floorPlan }: FloorPlan3DModelProps) {
    const scale = floorPlan.scale || 50;

    // Calculate bounds for ground plane
    const bounds = useMemo(() => {
        let maxX = 0, maxZ = 0;
        floorPlan.walls.forEach(wall => {
            maxX = Math.max(maxX, wall.start.x / scale, wall.end.x / scale);
            maxZ = Math.max(maxZ, wall.start.y / scale, wall.end.y / scale);
        });
        return Math.max(maxX, maxZ, 10);
    }, [floorPlan.walls, scale]);

    return (
        <group>
            {/* Ground */}
            <Ground size={bounds} />

            {/* Walls */}
            {floorPlan.walls.map(wall => (
                <Wall3D key={wall.id} wall={wall} scale={scale} />
            ))}

            {/* Doors */}
            {floorPlan.doors.map(door => (
                <Door3D key={door.id} door={door} scale={scale} />
            ))}

            {/* Windows */}
            {floorPlan.windows.map(win => (
                <Window3D key={win.id} window={win} scale={scale} />
            ))}
        </group>
    );
}
