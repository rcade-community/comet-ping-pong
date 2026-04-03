import type { Vec2, BallState, PaddleState, BodyState } from "../types";
import { G, BALL_RADIUS } from "../constants";

export function computeGravity(ballPos: Vec2, bodies: Map<string, BodyState>): Vec2 {
    let ax = 0;
    let ay = 0;

    for (const body of bodies.values()) {
        const dx = body.position.x - ballPos.x;
        const dy = body.position.y - ballPos.y;
        const rSq = Math.max(dx * dx + dy * dy, 0.01);
        const r = Math.sqrt(rSq);
        const a = (G * body.mass) / rSq;
        ax += a * (dx / r);
        ay += a * (dy / r);
    }

    return { x: ax, y: ay };
}

export function ballHitsPaddle(ball: BallState, paddle: PaddleState): boolean {
    const closestX = Math.max(paddle.x, Math.min(ball.position.x, paddle.x + paddle.w));
    const closestY = Math.max(paddle.y, Math.min(ball.position.y, paddle.y + paddle.h));
    const dx = ball.position.x - closestX;
    const dy = ball.position.y - closestY;
    return dx * dx + dy * dy < BALL_RADIUS * BALL_RADIUS;
}
