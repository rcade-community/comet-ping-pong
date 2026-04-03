import type p5 from "p5";
import type { Score } from "../types";
import { WIDTH, HEIGHT } from "../constants";

export function drawScore(p: p5, score: Score): void {
    p.fill(255);
    p.noStroke();
    p.textAlign(p.CENTER, p.BOTTOM);
    p.textSize(10);
    p.text(`${score.p2}  —  ${score.p1}`, WIDTH / 2, HEIGHT - 12);
}

export function drawDate(p: p5, date: Date): void {
    p.fill(255);
    p.noStroke();
    p.textAlign(p.CENTER, p.BOTTOM);
    p.textSize(6);
    p.text(
        date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
        }),
        WIDTH / 2,
        HEIGHT - 4,
    );
}
