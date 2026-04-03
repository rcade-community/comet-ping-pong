import type p5 from "p5";
import type { Scene, SceneManager } from "./SceneManager";
import { WIDTH, HEIGHT } from "../constants";
import { startOnePlayerPressed, startTwoPlayerPressed } from "../input";

export class MainMenu implements Scene {
    private manager: SceneManager;

    constructor(manager: SceneManager) {
        this.manager = manager;
    }

    enter(): void {}
    exit(): void {}

    update(_p: p5): void {
        if (startOnePlayerPressed()) {
            this.manager.switchTo("game", "1P");
        } else if (startTwoPlayerPressed()) {
            this.manager.switchTo("game", "2P");
        }
    }

    draw(p: p5): void {
        p.background(0);

        p.fill(255);
        p.noStroke();
        p.textAlign(p.CENTER, p.CENTER);

        p.textSize(14);
        p.text("COMET PING PONG", WIDTH / 2, HEIGHT / 2 - 30);

        p.textSize(8);
        p.text("Press 1P START", WIDTH / 2, HEIGHT / 2 + 5);
        p.text("Press 2P START", WIDTH / 2, HEIGHT / 2 + 20);
    }
}
