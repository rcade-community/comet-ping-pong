export interface Vec2 {
    x: number;
    y: number;
}

export interface BallState {
    position: Vec2;
    velocity: Vec2;
    prevPositions: Vec2[];
}

export interface PaddleState {
    x: number;
    y: number;
    w: number;
    h: number;
}

export interface BodyStyle {
    radius: number;
    color: string;
}

export interface BodyState {
    name: string;
    mass: number;
    position: Vec2;
}

export interface Score {
    p1: number;
    p2: number;
}

export type GameMode = "1P" | "2P";
