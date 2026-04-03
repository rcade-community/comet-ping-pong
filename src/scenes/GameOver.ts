import type p5 from "p5";
import type { Scene, SceneManager } from "./SceneManager";
import type { Score } from "../types";
import { WIDTH, HEIGHT } from "../constants";
import { anyStartPressed } from "../input";

interface GameOverData {
    winner: 1 | 2;
    score: Score;
}

export class GameOver implements Scene {
    private manager: SceneManager;
    private winner: 1 | 2 = 1;
    private score: Score = { p1: 0, p2: 0 };

    constructor(manager: SceneManager) {
        this.manager = manager;
    }

    enter(data?: unknown): void {
        const d = data as GameOverData;
        this.winner = d.winner;
        this.score = d.score;
    }

    exit(): void {}

    update(_p: p5): void {
        if (anyStartPressed()) {
            this.manager.switchTo("menu");
        }
    }

    draw(p: p5): void {
        p.background(0);

        p.fill(255);
        p.noStroke();
        p.textAlign(p.CENTER, p.CENTER);

        p.textSize(14);
        p.text(`PLAYER ${this.winner} WINS!`, WIDTH / 2, HEIGHT / 2 - 25);

        p.textSize(10);
        p.text(`${this.score.p2}  —  ${this.score.p1}`, WIDTH / 2, HEIGHT / 2);

        p.textSize(8);
        p.text("Press START to play again", WIDTH / 2, HEIGHT / 2 + 25);
    }
}
