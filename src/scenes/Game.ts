import type p5 from "p5";
import type { Scene, SceneManager } from "./SceneManager";
import type { BallState, PaddleState, BodyState, Score, GameMode } from "../types";
import { WIN_SCORE } from "../constants";
import { PLAYER_1, PLAYER_2, p1APressed } from "../input";
import { computeScaleFactor, updateBodies, drawBodies } from "../game/bodies";
import { createBall, updateBall, drawBall } from "../game/ball";
import { createPaddles, updatePaddle, updateAI, drawPaddles } from "../game/paddle";
import { drawScore, drawDate } from "../game/renderer";

export class Game implements Scene {
    private manager: SceneManager;
    private mode: GameMode = "1P";
    private ball!: BallState;
    private paddles!: { p1: PaddleState; p2: PaddleState };
    private bodies: Map<string, BodyState> = new Map();
    private score!: Score;
    private date!: Date;
    private scaleFactor = 0;
    private p!: p5;

    constructor(manager: SceneManager) {
        this.manager = manager;
    }

    enter(data?: unknown): void {
        if (typeof data === "string") {
            this.mode = data as GameMode;
        }
        this.date = new Date();
        this.scaleFactor = computeScaleFactor(this.date);
        this.bodies = updateBodies(this.date, this.scaleFactor);
        this.score = { p1: 0, p2: 0 };
        // Ball will be created once we have the p5 instance in update
        this.ball = null!;
        this.paddles = createPaddles();
    }

    exit(): void {}

    update(p: p5): void {
        this.p = p;

        // Create ball on first frame (need p5 for random)
        if (!this.ball) {
            this.ball = createBall(p);
        }

        // Pause
        if (p1APressed()) {
            this.manager.push("pause");
            return;
        }

        // Advance date and update celestial bodies
        this.date.setDate(this.date.getDate() + 1);
        this.bodies = updateBodies(this.date, this.scaleFactor);

        // Update paddles
        updatePaddle(this.paddles.p1, PLAYER_1.DPAD.up, PLAYER_1.DPAD.down);
        if (this.mode === "2P") {
            updatePaddle(this.paddles.p2, PLAYER_2.DPAD.up, PLAYER_2.DPAD.down);
        } else {
            updateAI(this.paddles.p2, this.ball);
        }

        // Update ball
        const scored = updateBall(this.ball, this.bodies, this.paddles.p1, this.paddles.p2);
        if (scored) {
            if (scored === "p1") this.score.p1++;
            else this.score.p2++;

            // Check for winner
            if (this.score.p1 >= WIN_SCORE) {
                this.manager.switchTo("gameover", { winner: 1, score: { ...this.score } });
                return;
            }
            if (this.score.p2 >= WIN_SCORE) {
                this.manager.switchTo("gameover", { winner: 2, score: { ...this.score } });
                return;
            }

            // Reset ball and date
            this.date = new Date();
            this.ball = createBall(p);
        }
    }

    draw(p: p5): void {
        p.background(0);
        drawBodies(p, this.bodies);
        if (this.ball) {
            drawBall(p, this.ball);
        }
        if (this.paddles) {
            drawPaddles(p, this.paddles.p1, this.paddles.p2);
        }
        drawScore(p, this.score || { p1: 0, p2: 0 });
        drawDate(p, this.date || new Date());
    }
}
