// Canvas setup and rendering are kept separate so gameplay can be added cleanly later.
const canvas = document.querySelector("#gameCanvas");
const context = canvas?.getContext("2d");
const canvasFrame = document.querySelector(".canvas-frame");

const COLORS = {
  amber: "#d99742",
  paleAmber: "#e9c184",
  muted: "#9b8265",
  background: "#15100b",
};

function resizeCanvas() {
  if (!canvas || !context || !canvasFrame) return;

  const { width, height } = canvasFrame.getBoundingClientRect();
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  renderScene(width, height);
}

function drawCavernBackdrop(width, height) {
  const gradient = context.createRadialGradient(
    width * 0.5,
    height * 0.48,
    8,
    width * 0.5,
    height * 0.48,
    width * 0.68,
  );
  gradient.addColorStop(0, "#302013");
  gradient.addColorStop(0.52, "#1c140d");
  gradient.addColorStop(1, COLORS.background);
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);

  const glow = context.createRadialGradient(
    width * 0.5,
    height * 0.48,
    0,
    width * 0.5,
    height * 0.48,
    Math.min(width, height) * 0.38,
  );
  glow.addColorStop(0, "rgba(204, 129, 44, 0.12)");
  glow.addColorStop(1, "rgba(204, 129, 44, 0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, width, height);
}

function drawCentrifugeEmblem(width, height) {
  const centerX = width * 0.5;
  const centerY = height * 0.43;
  const radius = Math.min(width, height) * 0.19;

  context.save();
  context.translate(centerX, centerY);
  context.strokeStyle = "rgba(217, 151, 66, 0.28)";
  context.lineWidth = 1;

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

function drawWelcomeMessage(width, height) {
  const centerX = width / 2;
  const titleY = height * 0.77;

  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = COLORS.paleAmber;
  context.font = `600 ${Math.max(14, Math.min(24, width * 0.027))}px "Segoe UI", sans-serif`;
  context.fillText("AMBER CAVERN CENTRIFUGE", centerX, titleY);

  context.fillStyle = COLORS.muted;
  context.font = `${Math.max(9, Math.min(12, width * 0.014))}px "Segoe UI", sans-serif`;
  context.fillText("YOUR EXPEDITION IS BEING PREPARED", centerX, titleY + 27);
}

function renderScene(width, height) {
  if (!context) return;

  context.clearRect(0, 0, width, height);
  drawCavernBackdrop(width, height);
  drawCentrifugeEmblem(width, height);
  drawWelcomeMessage(width, height);
}

function initializeGameShell() {
  if (!canvas || !context || !canvasFrame) {
    console.error("The game canvas or its rendering context could not be initialized.");
    return;
  }

  const resizeObserver = new ResizeObserver(resizeCanvas);
  resizeObserver.observe(canvasFrame);
  resizeCanvas();
}

initializeGameShell();
