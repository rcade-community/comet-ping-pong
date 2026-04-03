import type p5 from "p5";
import type { Scene, SceneManager } from "./SceneManager";
import { WIDTH, HEIGHT } from "../constants";
import { p1APressed } from "../input";

export class Pause implements Scene {
    private manager: SceneManager;

    constructor(manager: SceneManager) {
        this.manager = manager;
    }

    enter(): void {}
    exit(): void {}

    update(_p: p5): void {
        if (p1APressed()) {
            this.manager.pop();
        }
    }

    draw(p: p5): void {
        // Semi-transparent overlay
        p.fill(0, 0, 0, 150);
        p.noStroke();
        p.rect(0, 0, WIDTH, HEIGHT);

        p.fill(255);
        p.textAlign(p.CENTER, p.CENTER);
        p.textSize(14);
        p.text("PAUSED", WIDTH / 2, HEIGHT / 2 - 10);
        p.textSize(8);
        p.text("Press A to resume", WIDTH / 2, HEIGHT / 2 + 10);
    }
}
