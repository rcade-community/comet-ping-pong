import type p5 from "p5";

export interface Scene {
    enter(data?: unknown): void;
    exit(): void;
    update(p: p5): void;
    draw(p: p5): void;
}

export class SceneManager {
    private scenes = new Map<string, Scene>();
    private stack: Scene[] = [];

    register(name: string, scene: Scene): void {
        this.scenes.set(name, scene);
    }

    switchTo(name: string, data?: unknown): void {
        const scene = this.scenes.get(name);
        if (!scene) throw new Error(`Unknown scene: ${name}`);

        if (this.stack.length > 0) {
            this.top().exit();
        }
        this.stack = [scene];
        scene.enter(data);
    }

    push(name: string, data?: unknown): void {
        const scene = this.scenes.get(name);
        if (!scene) throw new Error(`Unknown scene: ${name}`);

        this.stack.push(scene);
        scene.enter(data);
    }

    pop(): void {
        if (this.stack.length > 1) {
            this.stack.pop()!.exit();
        }
    }

    update(p: p5): void {
        if (this.stack.length > 0) {
            this.top().update(p);
        }
    }

    draw(p: p5): void {
        // Draw all scenes in the stack (bottom to top) so overlays work
        for (const scene of this.stack) {
            scene.draw(p);
        }
    }

    private top(): Scene {
        return this.stack[this.stack.length - 1];
    }
}
