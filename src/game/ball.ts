import type p5 from "p5";
import type { BallState, PaddleState, BodyState } from "../types";
import {
    WIDTH,
    HEIGHT,
    BALL_RADIUS,
    BALL_INITIAL_SPEED,
    TRAIL_LENGTH,
    HIT_BOOST,
} from "../constants";
import { computeGravity, ballHitsPaddle } from "./physics";

export function createBall(p: p5): BallState {
    const angle = p.random(p.TWO_PI);
    return {
        position: { x: WIDTH / 2, y: 0 },
        velocity: {
            x: BALL_INITIAL_SPEED * Math.cos(angle),
            y: BALL_INITIAL_SPEED * Math.sin(angle),
        },
        prevPositions: [],
    };
}

/** Returns "p1" or "p2" if a point was scored, null otherwise. */
export function updateBall(
    ball: BallState,
    bodies: Map<string, BodyState>,
    p1: PaddleState,
    p2: PaddleState,
): "p1" | "p2" | null {
    // Apply gravity
    const accel = computeGravity(ball.position, bodies);
    ball.velocity.x += accel.x;
    ball.velocity.y += accel.y;

    // Store trail
    ball.prevPositions.push({ x: ball.position.x, y: ball.position.y });
    if (ball.prevPositions.length > TRAIL_LENGTH) {
        ball.prevPositions.shift();
    }

    // Move
    ball.position.x += ball.velocity.x;
    ball.position.y += ball.velocity.y;

    // Left/right scoring (p1 is left, p2 is right)
    if (ball.position.x < 0) return "p2";
    if (ball.position.x > WIDTH) return "p1";

    // Top/bottom bounce
    if (ball.position.y < 0 || ball.position.y > HEIGHT) {
        ball.velocity.y *= -1;
    }

    // Paddle collisions (p1 is left, p2 is right)
    if (ballHitsPaddle(ball, p1)) {
        ball.velocity.x *= -HIT_BOOST;
        ball.velocity.y *= HIT_BOOST;
        ball.position.x = p1.x + p1.w + BALL_RADIUS;
    }
    if (ballHitsPaddle(ball, p2)) {
        ball.velocity.x *= -HIT_BOOST;
        ball.velocity.y *= HIT_BOOST;
        ball.position.x = p2.x - BALL_RADIUS;
    }

    return null;
}

export function drawBall(p: p5, ball: BallState): void {
    const len = ball.prevPositions.length;
    for (let i = 0; i < len; i++) {
        const alpha = ((i + 1) / len) * 255;
        p.fill(255, 255, 255, alpha);
        p.noStroke();
        p.circle(
            ball.prevPositions[i].x,
            ball.prevPositions[i].y,
            BALL_RADIUS * 2 * (alpha / 255),
        );
    }
    p.fill(255);
    p.noStroke();
    p.circle(ball.position.x, ball.position.y, BALL_RADIUS * 2);
}
