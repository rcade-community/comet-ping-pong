# Comet Ping Pong

Pong game for the [RCade](https://rcade.recurse.com) arcade cabinet where the ball's trajectory is influenced by gravitational forces from solar system bodies (Sun through Pluto). Ported from a vanilla JS original (solar-pong) to TypeScript.

## Tech Stack

- **p5.js** (instance mode) for rendering — all p5 calls go through the `p` parameter, not globals
- **TypeScript** with strict mode
- **Vite** for dev server and builds
- **@rcade/plugin-input-classic** for arcade controls (DPAD, A/B buttons, system start buttons)
- **planet-positions.js** — bundled JPL ephemeris library loaded as a global script (`window.lagrange.planet_positions`), typed via `src/planet-positions.d.ts`

## Project Structure

```
src/
  sketch.ts              — Entry point: creates p5 instance, wires scene manager
  constants.ts           — All tunable game constants (physics, dimensions, styles)
  types.ts               — Shared TypeScript interfaces
  input.ts               — Wraps @rcade/plugin-input-classic with edge detection
  planet-positions.d.ts  — Type declarations for the global planet-positions API
  scenes/
    SceneManager.ts      — Stack-based scene manager (switchTo, push/pop)
    MainMenu.ts          — Title screen, 1P/2P mode selection
    Game.ts              — Core gameplay scene
    GameOver.ts          — Winner display
    Pause.ts             — Pause overlay (pushed on top of Game)
  game/
    physics.ts           — Gravity computation, collision detection
    bodies.ts            — Celestial body fetching, scaling, rendering
    paddle.ts            — Paddle movement, AI logic
    ball.ts              — Ball state, update, trail rendering
    renderer.ts          — Score and date HUD
public/
  planet-positions.js    — Bundled JPL ephemeris data (loaded via script tag)
```

## Commands

- `npm run dev` — Start Vite dev server + RCade emulator
- `npm run build` — Production build to `dist/`

## RCade Constraints

- Fixed canvas: **336x262 pixels**
- Controls: PLAYER_1/PLAYER_2 DPAD + A/B buttons, SYSTEM.ONE_PLAYER / SYSTEM.TWO_PLAYER
- Dev keyboard mapping: P1 = WASD + F/G, P2 = IJKL + ;/', System = 1/2 keys

## Game Design

- **Scenes**: MainMenu → Game → GameOver, with Pause as a push overlay
- **1P mode**: Player 1 (right paddle, DPAD up/down) vs AI (left paddle, predictive tracking)
- **2P mode**: Player 1 (right, P1 DPAD) vs Player 2 (left, P2 DPAD)
- **Win condition**: First to 5 points
- **Physics**: Ball acceleration from Newton's gravity law applied per-frame from all 10 celestial bodies. Gravity constant `G` and ball/paddle speeds are tuned for the small screen in `constants.ts`.
- **Pause**: Press P1 A button (F key in dev) to toggle pause
