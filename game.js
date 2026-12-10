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
let environmentCanvas = null;
let dustParticles = [];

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

function buildCavernBackdrop() {
  const environmentContext = environmentCanvas.getContext("2d");
  const gradient = environmentContext.createRadialGradient(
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
  environmentContext.fillStyle = gradient;
  environmentContext.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  const centerLight = environmentContext.createRadialGradient(640, 345, 20, 640, 345, 470);
  centerLight.addColorStop(0, "rgba(195, 115, 38, 0.15)");
  centerLight.addColorStop(0.55, "rgba(121, 69, 28, 0.08)");
  centerLight.addColorStop(1, "rgba(17, 14, 12, 0)");
  environmentContext.fillStyle = centerLight;
  environmentContext.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  drawDistantCavern(environmentContext);
  drawRearCavernLayers(environmentContext);
  drawSideCavernWalls(environmentContext);
  drawCavernCeiling(environmentContext);
  drawEmbeddedMechanism(environmentContext, 155, 366, 0.82);
  drawEmbeddedMechanism(environmentContext, 1125, 348, 0.9);
  drawFossil(environmentContext, 106, 454, 0.8);
  drawFossil(environmentContext, 1172, 467, 0.72);
  drawCrystalCluster(environmentContext, 208, 508, 0.83, false);
  drawCrystalCluster(environmentContext, 1070, 516, 1.08, true);
  drawResinDeposit(environmentContext, 286, 554, 0.9);
  drawResinDeposit(environmentContext, 1018, 565, 1.1);
  drawCavernFloor(environmentContext);
}

function initializeCavernEnvironment() {
  environmentCanvas = document.createElement("canvas");
  environmentCanvas.width = LOGICAL_WIDTH;
  environmentCanvas.height = LOGICAL_HEIGHT;
  buildCavernBackdrop();
  createDustParticles();
}

function drawDistantCavern(target) {
  target.save();
  target.fillStyle = "#1c1713";
  target.beginPath();
  target.moveTo(0, 0);
  target.lineTo(LOGICAL_WIDTH, 0);
  target.lineTo(LOGICAL_WIDTH, 126);
  target.quadraticCurveTo(1190, 103, 1135, 125);
  target.quadraticCurveTo(1060, 83, 1002, 119);
  target.quadraticCurveTo(916, 80, 850, 126);
  target.quadraticCurveTo(750, 91, 677, 128);
  target.quadraticCurveTo(588, 85, 520, 130);
  target.quadraticCurveTo(430, 91, 353, 128);
  target.quadraticCurveTo(266, 78, 196, 124);
  target.quadraticCurveTo(93, 88, 0, 132);
  target.closePath();
  target.fill();

  target.fillStyle = "#181512";
  target.beginPath();
  target.moveTo(0, 580);
  target.quadraticCurveTo(160, 537, 302, 568);
  target.quadraticCurveTo(458, 540, 608, 579);
  target.quadraticCurveTo(786, 543, 930, 573);
  target.quadraticCurveTo(1110, 532, LOGICAL_WIDTH, 578);
  target.lineTo(LOGICAL_WIDTH, LOGICAL_HEIGHT);
  target.lineTo(0, LOGICAL_HEIGHT);
  target.closePath();
  target.fill();
  target.restore();
}

function drawRearCavernLayers(target) {
  target.save();
  target.lineCap = "round";

  target.strokeStyle = "rgba(92, 63, 39, 0.2)";
  target.lineWidth = 22;
  target.beginPath();
  target.moveTo(216, 598);
  target.bezierCurveTo(282, 388, 313, 202, 478, 158);
  target.quadraticCurveTo(640, 111, 802, 158);
  target.bezierCurveTo(967, 202, 998, 388, 1064, 598);
  target.stroke();

  target.strokeStyle = "rgba(166, 112, 60, 0.17)";
  target.lineWidth = 2;
  target.beginPath();
  target.moveTo(230, 584);
  target.bezierCurveTo(298, 383, 330, 211, 484, 171);
  target.quadraticCurveTo(640, 128, 796, 171);
  target.bezierCurveTo(950, 211, 982, 383, 1050, 584);
  target.stroke();

  target.strokeStyle = "rgba(99, 73, 49, 0.16)";
  target.lineWidth = 3;
  [
    [267, 548, 286, 432, 320, 365],
    [297, 584, 317, 474, 349, 411],
    [1013, 548, 994, 432, 960, 365],
    [983, 584, 963, 474, 931, 411],
  ].forEach(([x1, y1, cx, cy, x2, y2]) => {
    target.beginPath();
    target.moveTo(x1, y1);
    target.quadraticCurveTo(cx, cy, x2, y2);
    target.stroke();
  });
  target.restore();
}

function drawSideCavernWalls(target) {
  const wallGradient = target.createLinearGradient(0, 130, 0, 605);
  wallGradient.addColorStop(0, "#30251b");
  wallGradient.addColorStop(0.55, "#261d17");
  wallGradient.addColorStop(1, "#171411");
  target.fillStyle = wallGradient;

  target.beginPath();
  target.moveTo(0, 100);
  target.quadraticCurveTo(75, 122, 102, 182);
  target.quadraticCurveTo(156, 217, 191, 263);
  target.quadraticCurveTo(242, 322, 205, 368);
  target.quadraticCurveTo(258, 431, 217, 493);
  target.quadraticCurveTo(242, 543, 305, 581);
  target.lineTo(0, 652);
  target.closePath();
  target.fill();

  target.beginPath();
  target.moveTo(LOGICAL_WIDTH, 96);
  target.quadraticCurveTo(1200, 127, 1171, 190);
  target.quadraticCurveTo(1119, 232, 1085, 276);
  target.quadraticCurveTo(1045, 328, 1082, 379);
  target.quadraticCurveTo(1029, 435, 1075, 495);
  target.quadraticCurveTo(1051, 543, 978, 583);
  target.lineTo(LOGICAL_WIDTH, 656);
  target.closePath();
  target.fill();

  drawWallStrata(target, false);
  drawWallStrata(target, true);
  drawStalactite(target, 48, 113, 0.95);
  drawStalactite(target, 143, 156, 0.55);
  drawStalactite(target, 1228, 106, 0.86);
  drawStalactite(target, 1146, 148, 0.52);
  drawRockLedge(target, 8, 516, 0.9);
  drawRockLedge(target, 1129, 521, 0.92);
}

function drawWallStrata(target, mirrored) {
  target.save();
  if (mirrored) {
    target.translate(LOGICAL_WIDTH, 0);
    target.scale(-1, 1);
  }

  target.lineCap = "round";
  target.strokeStyle = "rgba(104, 79, 57, 0.38)";
  target.lineWidth = 3;
  [
    [24, 217, 106, 186, 168, 226],
    [12, 285, 96, 262, 185, 294],
    [26, 390, 105, 356, 194, 386],
    [35, 475, 123, 452, 205, 470],
  ].forEach(([x1, y1, cx, cy, x2, y2]) => {
    target.beginPath();
    target.moveTo(x1, y1);
    target.quadraticCurveTo(cx, cy, x2, y2);
    target.stroke();
  });

  target.strokeStyle = "rgba(12, 10, 9, 0.45)";
  target.lineWidth = 7;
  target.beginPath();
  target.moveTo(34, 323);
  target.quadraticCurveTo(82, 339, 108, 325);
  target.quadraticCurveTo(142, 314, 179, 331);
  target.stroke();

  target.fillStyle = "rgba(103, 78, 56, 0.27)";
  for (let index = 0; index < 12; index += 1) {
    const x = 25 + ((index * 43) % 152);
    const y = 207 + ((index * 61) % 278);
    target.beginPath();
    target.ellipse(x, y, 2 + (index % 3), 1.5, index * 0.4, 0, Math.PI * 2);
    target.fill();
  }
  target.restore();
}

function drawStalactite(target, x, y, scale) {
  target.save();
  target.translate(x, y);
  target.scale(scale, scale);
  const stone = target.createLinearGradient(0, 0, 20, 150);
  stone.addColorStop(0, "#38291d");
  stone.addColorStop(1, "#171411");
  target.fillStyle = stone;
  target.beginPath();
  target.moveTo(-26, -8);
  target.quadraticCurveTo(-7, 9, -5, 35);
  target.lineTo(-1, 70);
  target.lineTo(4, 102);
  target.quadraticCurveTo(9, 114, 13, 98);
  target.lineTo(24, 49);
  target.quadraticCurveTo(30, 18, 38, 1);
  target.closePath();
  target.fill();

  target.strokeStyle = "rgba(116, 87, 58, 0.35)";
  target.lineWidth = 2;
  target.beginPath();
  target.moveTo(-6, 15);
  target.quadraticCurveTo(9, 42, 8, 81);
  target.stroke();
  target.restore();
}

function drawRockLedge(target, x, y, scale) {
  target.save();
  target.translate(x, y);
  target.scale(scale, scale);
  target.fillStyle = "#211a14";
  target.beginPath();
  target.moveTo(-18, 30);
  target.quadraticCurveTo(20, -4, 68, 11);
  target.quadraticCurveTo(105, -1, 143, 34);
  target.lineTo(133, 72);
  target.lineTo(-21, 65);
  target.closePath();
  target.fill();
  target.strokeStyle = "rgba(137, 101, 63, 0.28)";
  target.lineWidth = 2;
  target.beginPath();
  target.moveTo(5, 25);
  target.quadraticCurveTo(48, 2, 81, 24);
  target.quadraticCurveTo(109, 16, 128, 32);
  target.stroke();
  target.restore();
}

function drawCavernCeiling(target) {
  target.save();
  const ceiling = target.createLinearGradient(0, 0, 0, 210);
  ceiling.addColorStop(0, "#100e0d");
  ceiling.addColorStop(0.7, "#221912");
  ceiling.addColorStop(1, "rgba(34, 25, 18, 0)");
  target.fillStyle = ceiling;
  target.beginPath();
  target.moveTo(0, 0);
  target.lineTo(LOGICAL_WIDTH, 0);
  target.lineTo(LOGICAL_WIDTH, 112);
  target.quadraticCurveTo(1110, 147, 1040, 116);
  target.quadraticCurveTo(930, 158, 832, 110);
  target.quadraticCurveTo(728, 145, 640, 114);
  target.quadraticCurveTo(522, 155, 418, 111);
  target.quadraticCurveTo(306, 147, 212, 110);
  target.quadraticCurveTo(107, 145, 0, 101);
  target.closePath();
  target.fill();

  target.strokeStyle = "rgba(112, 78, 46, 0.25)";
  target.lineWidth = 2;
  target.beginPath();
  target.moveTo(0, 110);
  target.quadraticCurveTo(250, 150, 425, 120);
  target.quadraticCurveTo(605, 154, 790, 119);
  target.quadraticCurveTo(1045, 153, LOGICAL_WIDTH, 112);
  target.stroke();
  target.restore();
}

function drawCrystalCluster(target, x, y, scale, mirrored) {
  target.save();
  target.translate(x, y);
  target.scale(mirrored ? -scale : scale, scale);

  const aura = target.createRadialGradient(0, -55, 2, 0, -55, 132);
  aura.addColorStop(0, "rgba(241, 150, 43, 0.24)");
  aura.addColorStop(0.45, "rgba(210, 111, 34, 0.08)");
  aura.addColorStop(1, "rgba(210, 111, 34, 0)");
  target.fillStyle = aura;
  target.beginPath();
  target.arc(0, -55, 132, 0, Math.PI * 2);
  target.fill();

  const crystals = [
    { x: -47, height: 66, width: 23, shade: "#8d4b1f" },
    { x: -21, height: 103, width: 31, shade: "#bd7029" },
    { x: 13, height: 128, width: 36, shade: "#e1a044" },
    { x: 43, height: 79, width: 27, shade: "#a75b22" },
    { x: 68, height: 48, width: 21, shade: "#76401e" },
  ];

  crystals.forEach(({ x: crystalX, height, width, shade }) => {
    const baseY = 4 - Math.max(0, 23 - Math.abs(crystalX) * 0.28);
    const tip = crystalX + width * 0.08;
    const facets = target.createLinearGradient(crystalX, -height, crystalX + width, 0);
    facets.addColorStop(0, "#f5c86c");
    facets.addColorStop(0.36, shade);
    facets.addColorStop(1, "#3b2417");

    target.fillStyle = facets;
    target.beginPath();
    target.moveTo(crystalX - width * 0.5, baseY);
    target.lineTo(crystalX - width * 0.42, -height * 0.68);
    target.lineTo(tip, -height);
    target.lineTo(crystalX + width * 0.48, -height * 0.64);
    target.lineTo(crystalX + width * 0.5, baseY);
    target.closePath();
    target.fill();

    target.strokeStyle = "rgba(255, 207, 114, 0.72)";
    target.lineWidth = 1.4;
    target.beginPath();
    target.moveTo(crystalX - width * 0.42, -height * 0.68);
    target.lineTo(tip, -height);
    target.lineTo(crystalX + width * 0.15, baseY);
    target.stroke();

    target.strokeStyle = "rgba(255, 224, 153, 0.28)";
    target.beginPath();
    target.moveTo(tip, -height);
    target.lineTo(crystalX + width * 0.48, -height * 0.64);
    target.lineTo(crystalX + width * 0.15, baseY);
    target.stroke();
  });
  target.restore();
}

function drawResinDeposit(target, x, y, scale) {
  target.save();
  target.translate(x, y);
  target.scale(scale, scale);

  const resin = target.createRadialGradient(-12, -9, 3, 0, 0, 82);
  resin.addColorStop(0, "rgba(255, 194, 79, 0.91)");
  resin.addColorStop(0.38, "rgba(209, 113, 28, 0.82)");
  resin.addColorStop(1, "rgba(91, 42, 18, 0.08)");
  target.fillStyle = resin;
  target.beginPath();
  target.moveTo(-78, 10);
  target.bezierCurveTo(-61, -8, -39, -5, -24, -23);
  target.bezierCurveTo(-2, -42, 11, -11, 33, -19);
  target.bezierCurveTo(53, -27, 73, -7, 77, 12);
  target.bezierCurveTo(49, 28, 26, 18, 2, 34);
  target.bezierCurveTo(-28, 41, -56, 32, -78, 10);
  target.closePath();
  target.fill();

  target.strokeStyle = "rgba(255, 201, 102, 0.5)";
  target.lineWidth = 2;
  target.beginPath();
  target.moveTo(-52, 4);
  target.quadraticCurveTo(-21, -19, 3, -9);
  target.quadraticCurveTo(28, -1, 54, -13);
  target.stroke();

  target.fillStyle = "rgba(255, 184, 67, 0.7)";
  target.beginPath();
  target.moveTo(-15, 20);
  target.bezierCurveTo(-12, 32, -19, 42, -13, 51);
  target.bezierCurveTo(-5, 43, -9, 31, -5, 23);
  target.closePath();
  target.fill();
  target.restore();
}

function drawFossil(target, x, y, scale) {
  target.save();
  target.translate(x, y);
  target.scale(scale, scale);
  target.strokeStyle = "rgba(187, 153, 109, 0.36)";
  target.lineWidth = 3;

  target.beginPath();
  target.arc(0, 0, 37, 0.18, Math.PI * 1.78);
  target.stroke();
  target.beginPath();
  target.arc(-3, -1, 23, 0.1, Math.PI * 1.68);
  target.stroke();
  target.beginPath();
  target.arc(-5, -2, 9, 0, Math.PI * 1.6);
  target.stroke();

  target.lineWidth = 1.5;
  for (let index = 0; index < 8; index += 1) {
    const angle = -1.05 + index * 0.37;
    const innerRadius = 13 + (index % 3) * 2;
    const outerRadius = 35;
    target.beginPath();
    target.moveTo(Math.cos(angle) * innerRadius, Math.sin(angle) * innerRadius);
    target.quadraticCurveTo(
      Math.cos(angle + 0.12) * 25,
      Math.sin(angle + 0.12) * 25,
      Math.cos(angle + 0.22) * outerRadius,
      Math.sin(angle + 0.22) * outerRadius,
    );
    target.stroke();
  }
  target.restore();
}

function drawEmbeddedMechanism(target, x, y, scale) {
  target.save();
  target.translate(x, y);
  target.scale(scale, scale);
  target.strokeStyle = "rgba(173, 117, 55, 0.2)";
  target.lineWidth = 5;
  target.beginPath();
  target.arc(0, 0, 68, 0.2, Math.PI * 1.92);
  target.stroke();
  target.strokeStyle = "rgba(215, 159, 83, 0.32)";
  target.lineWidth = 2;
  target.beginPath();
  target.arc(0, 0, 52, 0, Math.PI * 2);
  target.stroke();

  for (let index = 0; index < 12; index += 1) {
    const angle = (index / 12) * Math.PI * 2;
    const inner = index % 3 === 0 ? 56 : 61;
    const outer = 73;
    target.beginPath();
    target.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
    target.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
    target.stroke();
  }

  target.fillStyle = "rgba(220, 163, 83, 0.46)";
  for (let index = 0; index < 6; index += 1) {
    const angle = (index / 6) * Math.PI * 2;
    target.beginPath();
    target.arc(Math.cos(angle) * 52, Math.sin(angle) * 52, 3, 0, Math.PI * 2);
    target.fill();
  }
  target.restore();
}

function drawCavernFloor(target) {
  target.save();
  const floor = target.createLinearGradient(0, 567, 0, LOGICAL_HEIGHT);
  floor.addColorStop(0, "#35261a");
  floor.addColorStop(0.18, "#241b15");
  floor.addColorStop(1, "#100e0c");
  target.fillStyle = floor;
  target.beginPath();
  target.moveTo(0, 615);
  target.quadraticCurveTo(98, 585, 184, 611);
  target.quadraticCurveTo(277, 578, 353, 604);
  target.quadraticCurveTo(455, 590, 545, 611);
  target.quadraticCurveTo(640, 594, 735, 612);
  target.quadraticCurveTo(843, 584, 936, 609);
  target.quadraticCurveTo(1042, 577, 1121, 609);
  target.quadraticCurveTo(1198, 585, LOGICAL_WIDTH, 612);
  target.lineTo(LOGICAL_WIDTH, LOGICAL_HEIGHT);
  target.lineTo(0, LOGICAL_HEIGHT);
  target.closePath();
  target.fill();

  target.strokeStyle = "rgba(151, 105, 57, 0.32)";
  target.lineWidth = 2;
  target.beginPath();
  target.moveTo(0, 615);
  target.quadraticCurveTo(197, 595, 353, 604);
  target.quadraticCurveTo(542, 621, 735, 612);
  target.quadraticCurveTo(945, 591, 1121, 609);
  target.quadraticCurveTo(1203, 595, LOGICAL_WIDTH, 612);
  target.stroke();

  target.strokeStyle = "rgba(108, 81, 55, 0.31)";
  target.lineWidth = 2;
  [
    [63, 656, 102, 637, 129, 649],
    [198, 691, 230, 658, 274, 669],
    [891, 678, 929, 644, 963, 653],
    [1101, 658, 1150, 635, 1201, 652],
  ].forEach(([x1, y1, cx, cy, x2, y2]) => {
    target.beginPath();
    target.moveTo(x1, y1);
    target.quadraticCurveTo(cx, cy, x2, y2);
    target.stroke();
  });

  target.strokeStyle = "rgba(99, 75, 52, 0.22)";
  target.lineWidth = 1.5;
  [
    [12, 642, 94, 622, 172, 638],
    [302, 631, 382, 650, 476, 638],
    [487, 670, 568, 647, 638, 662],
    [668, 635, 757, 653, 842, 637],
    [972, 666, 1052, 642, 1128, 657],
    [1134, 635, 1185, 624, 1268, 643],
  ].forEach(([x1, y1, cx, cy, x2, y2]) => {
    target.beginPath();
    target.moveTo(x1, y1);
    target.quadraticCurveTo(cx, cy, x2, y2);
    target.stroke();
  });

  const stones = [
    [36, 636, 10, 4], [151, 671, 8, 3], [325, 620, 7, 3],
    [394, 682, 12, 4], [534, 641, 9, 3], [715, 683, 11, 4],
    [817, 625, 8, 3], [1002, 674, 10, 4], [1171, 631, 9, 3],
    [1238, 684, 12, 4],
  ];
  stones.forEach(([x, y, width, height], index) => {
    target.fillStyle = index % 2 === 0
      ? "rgba(125, 91, 56, 0.34)"
      : "rgba(63, 49, 37, 0.62)";
    target.beginPath();
    target.ellipse(x, y, width, height, index * 0.18, 0, Math.PI * 2);
    target.fill();
    target.strokeStyle = "rgba(177, 129, 72, 0.18)";
    target.lineWidth = 1;
    target.stroke();
  });

  target.fillStyle = "rgba(188, 130, 62, 0.22)";
  for (let index = 0; index < 32; index += 1) {
    const x = (index * 83 + 29) % LOGICAL_WIDTH;
    const y = 625 + ((index * 47) % 88);
    const width = 2 + (index % 4) * 1.5;
    target.beginPath();
    target.ellipse(x, y, width, 1.7, index * 0.23, 0, Math.PI * 2);
    target.fill();
  }
  target.restore();
}

function createDustParticles() {
  dustParticles = Array.from({ length: 34 }, (_, index) => ({
    x: (index * 173 + 61) % LOGICAL_WIDTH,
    y: (index * 109 + 37) % LOGICAL_HEIGHT,
    baseX: (index * 173 + 61) % LOGICAL_WIDTH,
    speed: 8 + (index % 7) * 2.4,
    size: index % 8 === 0 ? 2.2 : 1.1 + (index % 3) * 0.35,
    phase: index * 1.73,
  }));
}

function drawDustParticles() {
  context.save();
  context.globalCompositeOperation = "lighter";
  dustParticles.forEach((particle) => {
    const shimmer = 0.18 + (Math.sin(game.elapsedTime * 1.7 + particle.phase) + 1) * 0.16;
    context.globalAlpha = shimmer;
    context.fillStyle = particle.size > 2 ? "#ffc05f" : "#df9a43";
    context.beginPath();
    context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    context.fill();
  });
  context.restore();
}

function updateDustParticles(deltaTime) {
  dustParticles.forEach((particle) => {
    particle.y -= particle.speed * deltaTime;
    particle.x = particle.baseX + Math.sin(game.elapsedTime * 0.45 + particle.phase) * 9;
    if (particle.y < 115) particle.y = LOGICAL_HEIGHT - 15;
  });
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

  context.drawImage(environmentCanvas, 0, 0);
  drawDustParticles();
  drawCentrifugeEmblem();
  drawStateMessage();
}

function update(deltaTime) {
  game.elapsedTime += deltaTime;
  game.stateTime += deltaTime;
  updateDustParticles(deltaTime);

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
  initializeCavernEnvironment();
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
