import type { BodyStyle } from "./types";

export const WIDTH = 336;
export const HEIGHT = 262;

export const PADDLE_WIDTH = 4;
export const PADDLE_HEIGHT = 40;
export const PADDLE_SPEED = 4;
export const PADDLE_X_OFFSET = 16;

export const BALL_RADIUS = 4;
export const BALL_INITIAL_SPEED = 2;
export const TRAIL_LENGTH = 50;

export const G = 1e-28;
export const HIT_BOOST = 1.1;
export const WIN_SCORE = 5;

export const BODY_NAMES = [
    "sun",
    "mercury",
    "venus",
    "earth",
    "mars",
    "jupiter",
    "saturn",
    "uranus",
    "neptune",
    "pluto",
] as const;

export const BODY_STYLES: Record<string, BodyStyle> = {
    sun: { radius: 8, color: "#fdf83e" },
    mercury: { radius: 2, color: "#a41600" },
    venus: { radius: 3, color: "#dcb100" },
    earth: { radius: 4, color: "#1ee6a9" },
    mars: { radius: 3, color: "#de2202" },
    jupiter: { radius: 6, color: "#f89125" },
    saturn: { radius: 5, color: "#f5ca66" },
    uranus: { radius: 4, color: "#66f5d5" },
    neptune: { radius: 5, color: "#66c9f5" },
    pluto: { radius: 2, color: "#1887dc" },
};
