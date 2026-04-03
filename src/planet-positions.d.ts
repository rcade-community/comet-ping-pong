interface PlanetPosition {
    name: string;
    position: { x: number; y: number; z: number };
    velocity: { x: number; y: number; z: number };
}

interface CelestialBodyData {
    name: string;
    mass: number;
    radius: number;
    position: { x: number; y: number; z: number };
    velocity: { x: number; y: number; z: number };
}

interface PlanetPositionsAPI {
    getPositions(date: Date, calculateVelocity?: boolean): PlanetPosition[];
    getBody(name: string): CelestialBodyData;
}

declare global {
    interface Window {
        lagrange: {
            planet_positions: PlanetPositionsAPI;
        };
    }
}

export {};
