const LOGICAL_WIDTH = 1280;
const LOGICAL_HEIGHT = 720;
const MAX_DELTA_TIME = 0.05;
const INTRO_DURATION = 2;

const GAME_STATES = Object.freeze({
  MENU: "MENU",
  LEVEL_SELECT: "LEVEL_SELECT",
  INTRO: "INTRO",
  PLAYING: "PLAYING",
  PAUSED: "PAUSED",
  LEVEL_COMPLETE: "LEVEL_COMPLETE",
  GAME_OVER: "GAME_OVER",
});

const COLORS = Object.freeze({
  amber: "#d99742",
  paleAmber: "#e9c184",
  muted: "#9b8265",
  background: "#15100b",
});

const canvas = document.querySelector("#gameCanvas");
const context = canvas?.getContext("2d", { alpha: false });

const game = {
  state: GAME_STATES.MENU,
  elapsedTime: 0,
  stateTime: 0,
  lastFrameTime: 0,
  animationFrameId: null,
  input: {
    keys: new Set(),
    mouse: {
      x: 0,
      y: 0,
      isDown: false,
    },
  },

  setState(nextState) {
    if (!Object.values(GAME_STATES).includes(nextState)) {
      throw new Error(`Unknown game state: ${nextState}`);
    }

    if (this.state === nextState) return;
    this.state = nextState;
    this.stateTime = 0;
  },
};

function drawCavernBackdrop() {
  const gradient = context.createRadialGradient(
    LOGICAL_WIDTH * 0.5,
    LOGICAL_HEIGHT * 0.46,
    8,
    LOGICAL_WIDTH * 0.5,
    LOGICAL_HEIGHT * 0.46,
    LOGICAL_WIDTH * 0.68,
  );
  gradient.addColorStop(0, "#302013");
  gradient.addColorStop(0.52, "#1c140d");
  gradient.addColorStop(1, COLORS.background);
  context.fillStyle = gradient;
  context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  const glow = context.createRadialGradient(
    LOGICAL_WIDTH * 0.5,
    LOGICAL_HEIGHT * 0.46,
    0,
    LOGICAL_WIDTH * 0.5,
    LOGICAL_HEIGHT * 0.46,
    LOGICAL_HEIGHT * 0.62,
  );
  glow.addColorStop(0, "rgba(204, 129, 44, 0.12)");
  glow.addColorStop(1, "rgba(204, 129, 44, 0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  context.fillStyle = "rgba(233, 193, 132, 0.22)";
  for (let index = 0; index < 38; index += 1) {
    const x = ((index * 197 + 73) % LOGICAL_WIDTH);
    const y = ((index * 113 + 41) % LOGICAL_HEIGHT);
    const size = index % 5 === 0 ? 2 : 1;
    context.fillRect(x, y, size, size);
  }
}

function drawCentrifugeEmblem() {
  const centerX = LOGICAL_WIDTH * 0.5;
  const centerY = LOGICAL_HEIGHT * 0.4;
  const radius = 145;
  const pulse = 0.92 + Math.sin(game.elapsedTime * 1.5) * 0.08;

  context.save();
  context.translate(centerX, centerY);
  context.scale(pulse, pulse);
  context.strokeStyle = "rgba(217, 151, 66, 0.28)";
  context.lineWidth = 2;

  [radius, radius * 0.78, radius * 0.48].forEach((ringRadius) => {
    context.beginPath();
    context.arc(0, 0, ringRadius, 0, Math.PI * 2);
    context.stroke();
  });

  context.strokeStyle = "rgba(217, 151, 66, 0.18)";
  context.beginPath();
  context.moveTo(-radius * 1.17, 0);
  context.lineTo(radius * 1.17, 0);
  context.moveTo(0, -radius * 1.17);
  context.lineTo(0, radius * 1.17);
  context.stroke();

  const core = context.createRadialGradient(0, 0, 2, 0, 0, radius * 0.4);
  core.addColorStop(0, "rgba(230, 171, 83, 0.2)");
  core.addColorStop(1, "rgba(230, 171, 83, 0)");
  context.fillStyle = core;
  context.beginPath();
  context.arc(0, 0, radius * 0.4, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function getStateMessage() {
  switch (game.state) {
    case GAME_STATES.MENU:
      return {
        title: "AMBER CAVERN CENTRIFUGE",
        subtitle: "PRESS ENTER OR CLICK TO BEGIN",
      };
    case GAME_STATES.LEVEL_SELECT:
      return {
        title: "LEVEL SELECT",
        subtitle: "PRESS ENTER OR CLICK TO DESCEND",
      };
    case GAME_STATES.INTRO:
      return {
        title: "AMBER VEIN 01",
        subtitle: "PREPARING YOUR EXPEDITION...",
      };
    case GAME_STATES.PLAYING:
      return {
        title: "ENGINE READY",
        subtitle: "GAMEPLAY SYSTEMS ARE COMING SOON · ESC TO PAUSE",
      };
    case GAME_STATES.PAUSED:
      return {
        title: "EXPEDITION PAUSED",
        subtitle: "PRESS ESC, ENTER, OR CLICK TO RESUME",
      };
    case GAME_STATES.LEVEL_COMPLETE:
      return {
        title: "LEVEL COMPLETE",
        subtitle: "PRESS ENTER OR CLICK TO RETURN TO THE MENU",
      };
    case GAME_STATES.GAME_OVER:
      return {
        title: "EXPEDITION ENDED",
        subtitle: "PRESS ENTER OR CLICK TO RETURN TO THE MENU",
      };
    default:
      return { title: "", subtitle: "" };
  }
}

function drawStateMessage() {
  const { title, subtitle } = getStateMessage();
  const titleY = LOGICAL_HEIGHT * 0.72;

  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = COLORS.paleAmber;
  context.font = '600 30px "Segoe UI", sans-serif';
  context.fillText(title, LOGICAL_WIDTH / 2, titleY);

  context.fillStyle = COLORS.muted;
  context.font = '14px "Segoe UI", sans-serif';
  context.fillText(subtitle, LOGICAL_WIDTH / 2, titleY + 38);
}

// Draw a complete frame without resizing the backing canvas, which avoids resize flicker.
function render() {
  if (!context) return;

  drawCavernBackdrop();
  drawCentrifugeEmblem();
  drawStateMessage();
}

function update(deltaTime) {
  game.elapsedTime += deltaTime;
  game.stateTime += deltaTime;

  if (game.state === GAME_STATES.INTRO && game.stateTime >= INTRO_DURATION) {
    game.setState(GAME_STATES.PLAYING);
  }
}

function gameLoop(timestamp) {
  if (game.lastFrameTime === 0) {
    game.lastFrameTime = timestamp;
  }

  const deltaTime = Math.min((timestamp - game.lastFrameTime) / 1000, MAX_DELTA_TIME);
  game.lastFrameTime = timestamp;

  update(deltaTime);
  render();
  game.animationFrameId = window.requestAnimationFrame(gameLoop);
}

function advanceState() {
  switch (game.state) {
    case GAME_STATES.MENU:
      game.setState(GAME_STATES.LEVEL_SELECT);
      break;
    case GAME_STATES.LEVEL_SELECT:
      game.setState(GAME_STATES.INTRO);
      break;
    case GAME_STATES.PAUSED:
      game.setState(GAME_STATES.PLAYING);
      break;
    case GAME_STATES.LEVEL_COMPLETE:
    case GAME_STATES.GAME_OVER:
      game.setState(GAME_STATES.MENU);
      break;
    default:
      break;
  }
}

function handleKeyDown(event) {
  game.input.keys.add(event.code);
  if (event.repeat) return;

  if (event.code === "Escape" && game.state === GAME_STATES.PLAYING) {
    game.setState(GAME_STATES.PAUSED);
    event.preventDefault();
    return;
  }

  if (event.code === "Escape" && game.state === GAME_STATES.PAUSED) {
    game.setState(GAME_STATES.PLAYING);
    event.preventDefault();
    return;
  }

  if (event.code === "Enter" || event.code === "Space") {
    if (game.state !== GAME_STATES.INTRO && game.state !== GAME_STATES.PLAYING) {
      advanceState();
    }
    event.preventDefault();
  }
}

function handleKeyUp(event) {
  game.input.keys.delete(event.code);
}

function updateMousePosition(event) {
  const bounds = canvas.getBoundingClientRect();
  if (bounds.width === 0 || bounds.height === 0) return;

  game.input.mouse.x = ((event.clientX - bounds.left) / bounds.width) * LOGICAL_WIDTH;
  game.input.mouse.y = ((event.clientY - bounds.top) / bounds.height) * LOGICAL_HEIGHT;
}

function handleMouseMove(event) {
  updateMousePosition(event);
}

function handleMouseDown(event) {
  updateMousePosition(event);
  game.input.mouse.isDown = true;
  canvas.focus();
}

function handleMouseUp(event) {
  updateMousePosition(event);
  game.input.mouse.isDown = false;
}

function handleCanvasClick() {
  if (game.state === GAME_STATES.INTRO || game.state === GAME_STATES.PLAYING) return;
  advanceState();
}

function clearInput() {
  game.input.keys.clear();
  game.input.mouse.isDown = false;
}

function initializeGame() {
  if (!canvas || !context) {
    console.error("The game canvas or its 2D rendering context could not be initialized.");
    return;
  }

  // Keep the drawing surface in logical pixels; CSS scales it responsively at 16:9.
  canvas.width = LOGICAL_WIDTH;
  canvas.height = LOGICAL_HEIGHT;
  canvas.addEventListener("mousemove", handleMouseMove);
  canvas.addEventListener("mousedown", handleMouseDown);
  canvas.addEventListener("mouseup", handleMouseUp);
  canvas.addEventListener("mouseleave", handleMouseUp);
  canvas.addEventListener("click", handleCanvasClick);
  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);
  window.addEventListener("blur", clearInput);
  document.addEventListener("visibilitychange", () => {
    game.lastFrameTime = 0;
    clearInput();
  });

  window.amberCavernGame = game;
  game.animationFrameId = window.requestAnimationFrame(gameLoop);
}

initializeGame();
