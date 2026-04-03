import type p5 from "p5";
import type { PaddleState, BallState } from "../types";
import { WIDTH, HEIGHT, PADDLE_WIDTH, PADDLE_HEIGHT, PADDLE_SPEED, PADDLE_X_OFFSET } from "../constants";

export function createPaddles(): { p1: PaddleState; p2: PaddleState } {
    return {
        p1: {
            x: WIDTH - PADDLE_X_OFFSET,
            y: HEIGHT / 2 - PADDLE_HEIGHT / 2,
            w: PADDLE_WIDTH,
            h: PADDLE_HEIGHT,
        },
        p2: {
            x: PADDLE_X_OFFSET - PADDLE_WIDTH,
            y: HEIGHT / 2 - PADDLE_HEIGHT / 2,
            w: PADDLE_WIDTH,
            h: PADDLE_HEIGHT,
        },
    };
}

export function updatePaddle(paddle: PaddleState, up: boolean, down: boolean): void {
    if (up) {
        paddle.y = Math.max(0, paddle.y - PADDLE_SPEED);
    }
    if (down) {
        paddle.y = Math.min(HEIGHT - PADDLE_HEIGHT, paddle.y + PADDLE_SPEED);
    }
}

export function updateAI(paddle: PaddleState, ball: BallState): void {
    // Only predict when ball is moving toward the AI paddle (left side)
    if (ball.velocity.x >= 0) {
        // Ball moving away — drift toward center
        const centerY = HEIGHT / 2 - PADDLE_HEIGHT / 2;
        if (paddle.y < centerY - PADDLE_SPEED) {
            paddle.y += PADDLE_SPEED;
        } else if (paddle.y > centerY + PADDLE_SPEED) {
            paddle.y -= PADDLE_SPEED;
        }
    } else {
        // Predict where ball will cross the paddle's x
        const t = (paddle.x + paddle.w - ball.position.x) / ball.velocity.x;
        let targetY = ball.position.y + t * ball.velocity.y;

        // Fold y to account for wall bounces
        targetY = targetY % (2 * HEIGHT);
        if (targetY < 0) targetY += 2 * HEIGHT;
        if (targetY > HEIGHT) targetY = 2 * HEIGHT - targetY;

        const aimY = targetY - PADDLE_HEIGHT / 2;
        if (paddle.y < aimY - PADDLE_SPEED) {
            paddle.y += PADDLE_SPEED;
        } else if (paddle.y > aimY + PADDLE_SPEED) {
            paddle.y -= PADDLE_SPEED;
        }
    }

    paddle.y = Math.max(0, Math.min(HEIGHT - PADDLE_HEIGHT, paddle.y));
}

export function drawPaddles(p: p5, p1: PaddleState, p2: PaddleState): void {
    p.fill(255);
    p.noStroke();
    p.rect(p1.x, p1.y, p1.w, p1.h);
    p.rect(p2.x, p2.y, p2.w, p2.h);
}
