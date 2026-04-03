import { PLAYER_1, PLAYER_2, SYSTEM, on } from "@rcade/plugin-input-classic";

export { PLAYER_1, PLAYER_2, SYSTEM };

// Edge detection: track buttons pressed since last flush
const pressedThisFrame = new Set<string>();

on("press", (data) => {
    if (data.type === "system") {
        pressedThisFrame.add(data.button);
    } else if (data.player !== undefined) {
        pressedThisFrame.add(`P${data.player}_${data.button}`);
    }
});

export function wasPressed(key: string): boolean {
    return pressedThisFrame.has(key);
}

// Convenience helpers for common edge-detected inputs
export function startOnePlayerPressed(): boolean {
    return wasPressed("ONE_PLAYER");
}

export function startTwoPlayerPressed(): boolean {
    return wasPressed("TWO_PLAYER");
}

export function anyStartPressed(): boolean {
    return startOnePlayerPressed() || startTwoPlayerPressed();
}

export function p1APressed(): boolean {
    return wasPressed("P1_A");
}

export function flushInput(): void {
    pressedThisFrame.clear();
}
