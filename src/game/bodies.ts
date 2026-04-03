import type p5 from "p5";
import type { BodyState, Vec2 } from "../types";
import { BODY_NAMES, BODY_STYLES, WIDTH, HEIGHT } from "../constants";

function scaleAndTranslate(vec: { x: number; y: number }, scaleFactor: number): Vec2 {
    return {
        x: vec.x * scaleFactor + WIDTH / 2,
        y: -vec.y * scaleFactor + HEIGHT / 2,
    };
}

export function computeScaleFactor(date: Date): number {
    // Prepopulate positions so getBody returns valid data
    window.lagrange.planet_positions.getPositions(date, true);
    const pluto = window.lagrange.planet_positions.getBody("pluto");
    const radius = Math.sqrt(pluto.position.x ** 2 + pluto.position.y ** 2);
    return (0.6 * WIDTH) / radius;
}

export function updateBodies(date: Date, scaleFactor: number): Map<string, BodyState> {
    const positions = window.lagrange.planet_positions.getPositions(date, true);
    const bodies = new Map<string, BodyState>();

    for (const name of BODY_NAMES) {
        const body = window.lagrange.planet_positions.getBody(name);
        const posData = positions.find((p) => p.name === name);
        if (posData) {
            bodies.set(name, {
                name,
                mass: body.mass,
                position: scaleAndTranslate(posData.position, scaleFactor),
            });
        }
    }

    return bodies;
}

export function drawBodies(p: p5, bodies: Map<string, BodyState>): void {
    for (const [name, body] of bodies) {
        const style = BODY_STYLES[name];
        if (!style) continue;
        p.fill(style.color);
        p.noStroke();
        p.circle(body.position.x, body.position.y, style.radius);
        p.fill(255);
        p.textSize(6);
        p.textAlign(p.CENTER, p.TOP);
        p.text(name, body.position.x, body.position.y + style.radius / 2 + 2);
    }
}
