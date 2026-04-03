import p5 from "p5";
import { flushInput } from "./input";
import { SceneManager } from "./scenes/SceneManager";
import { MainMenu } from "./scenes/MainMenu";
import { Game } from "./scenes/Game";
import { Pause } from "./scenes/Pause";
import { GameOver } from "./scenes/GameOver";

const WIDTH = 336;
const HEIGHT = 262;

const sketch = (p: p5) => {
    const manager = new SceneManager();

    p.setup = () => {
        p.createCanvas(WIDTH, HEIGHT);

        manager.register("menu", new MainMenu(manager));
        manager.register("game", new Game(manager));
        manager.register("pause", new Pause(manager));
        manager.register("gameover", new GameOver(manager));

        manager.switchTo("menu");
    };

    p.draw = () => {
        manager.update(p);
        manager.draw(p);
        flushInput();
    };
};

new p5(sketch, document.getElementById("sketch")!);
