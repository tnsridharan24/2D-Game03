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

const LEVELS = Object.freeze([
  Object.freeze({ number: 1, title: "THE FORGOTTEN CAVERN", difficulty: "EASY" }),
  Object.freeze({ number: 2, title: "CONVEYOR CHAOS", difficulty: "MODERATE" }),
  Object.freeze({ number: 3, title: "RESIN AWAKENING", difficulty: "MODERATE" }),
  Object.freeze({ number: 4, title: "MECHANICAL BREAKDOWN", difficulty: "HARD" }),
  Object.freeze({ number: 5, title: "THE AMBER CORE", difficulty: "EXTREME" }),
]);
const PROGRESS_STORAGE_KEY = "amberCavern.unlockedLevel";

function loadUnlockedLevel() {
  try {
    const savedLevel = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (savedLevel === null) return 1;

    const unlockedLevel = Number(savedLevel);
    if (Number.isInteger(unlockedLevel) && unlockedLevel >= 1 && unlockedLevel <= LEVELS.length) {
      return unlockedLevel;
    }

    console.warn("Saved Amber Cavern progress was invalid; starting at Level 1.");
  } catch (error) {
    console.error("Unable to load Amber Cavern progress.", error);
  }
  return 1;
}

function saveUnlockedLevel() {
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, String(game.unlockedLevel));
  } catch (error) {
    console.error("Unable to save Amber Cavern progress.", error);
  }
}

const canvas = document.querySelector("#gameCanvas");
const context = canvas?.getContext("2d", { alpha: false });
let environmentCanvas = null;
let dustParticles = [];
let uiButtons = [];

const game = {
  state: GAME_STATES.MENU,
  elapsedTime: 0,
  stateTime: 0,
  lastFrameTime: 0,
  animationFrameId: null,
  currentLevel: 1,
  unlockedLevel: loadUnlockedLevel(),
  soundEnabled: true,
  reducedMotion: false,
  activeDialog: null,
  notice: "",
  noticeTime: 0,
  audioContext: null,
  input: {
    keys: new Set(),
    mouse: {
      x: 0,
      y: 0,
      isDown: false,
      inside: false,
    },
    focusedButton: 0,
  },

  setState(nextState) {
    if (!Object.values(GAME_STATES).includes(nextState)) {
      throw new Error(`Unknown game state: ${nextState}`);
    }

    if (this.state === nextState) return;
    this.state = nextState;
    this.stateTime = 0;
    this.activeDialog = null;
    this.input.focusedButton = 0;
  },

  completeLevel() {
    if (this.state !== GAME_STATES.PLAYING) return false;

    this.unlockedLevel = Math.min(
      LEVELS.length,
      Math.max(this.unlockedLevel, this.currentLevel + 1),
    );
    saveUnlockedLevel();
    this.setState(GAME_STATES.LEVEL_COMPLETE);
    return true;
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
    const shimmer = game.reducedMotion
      ? 0.22
      : 0.18 + (Math.sin(game.elapsedTime * 1.7 + particle.phase) + 1) * 0.16;
    context.globalAlpha = shimmer;
    context.fillStyle = particle.size > 2 ? "#ffc05f" : "#df9a43";
    context.beginPath();
    context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    context.fill();
  });
  context.restore();
}

function updateDustParticles(deltaTime) {
  if (game.reducedMotion) return;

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
  const pulse = game.reducedMotion ? 1 : 0.92 + Math.sin(game.elapsedTime * 1.5) * 0.08;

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

function roundRectPath(x, y, width, height, radius) {
  const corner = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + corner, y);
  context.arcTo(x + width, y, x + width, y + height, corner);
  context.arcTo(x + width, y + height, x, y + height, corner);
  context.arcTo(x, y + height, x, y, corner);
  context.arcTo(x, y, x + width, y, corner);
  context.closePath();
}

function isPointInside(point, bounds) {
  return point.x >= bounds.x
    && point.x <= bounds.x + bounds.width
    && point.y >= bounds.y
    && point.y <= bounds.y + bounds.height;
}

function drawButton({ id, label, x, y, width, height, onClick, variant = "primary" }) {
  const bounds = { id, label, x, y, width, height, onClick };
  const buttonIndex = uiButtons.push(bounds) - 1;
  const hovered = game.input.mouse.inside && isPointInside(game.input.mouse, bounds);
  const focused = !game.input.mouse.inside && game.input.focusedButton === buttonIndex;
  const highlighted = hovered || focused;
  const progress = game.reducedMotion ? 1 : Math.min(game.stateTime / 0.24, 1);
  const entryOffset = (1 - progress) * 9;

  context.save();
  context.globalAlpha = 0.45 + progress * 0.55;
  context.translate(0, entryOffset);
  roundRectPath(x, y, width, height, 9);

  if (variant === "primary") {
    const fill = context.createLinearGradient(x, y, x, y + height);
    fill.addColorStop(0, highlighted ? "#f3c773" : "#dfaa53");
    fill.addColorStop(1, highlighted ? "#bf752e" : "#975222");
    context.fillStyle = fill;
  } else {
    context.fillStyle = highlighted ? "rgba(107, 70, 35, 0.92)" : "rgba(37, 29, 22, 0.9)";
  }
  context.shadowColor = highlighted ? "rgba(235, 159, 61, 0.5)" : "rgba(0, 0, 0, 0.26)";
  context.shadowBlur = highlighted ? 18 : 8;
  context.fill();
  context.shadowBlur = 0;
  context.strokeStyle = highlighted ? "rgba(255, 215, 143, 0.92)" : "rgba(222, 164, 87, 0.56)";
  context.lineWidth = focused ? 2.5 : 1;
  context.stroke();

  context.fillStyle = variant === "primary" ? "#24160b" : "#edd8b8";
  context.font = '600 15px "Segoe UI", sans-serif';
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(label, x + width / 2, y + height / 2 + entryOffset);
  context.restore();
}

function drawText(text, x, y, size, color, weight = 400, align = "center") {
  context.fillStyle = color;
  context.font = `${weight} ${size}px "Segoe UI", sans-serif`;
  context.textAlign = align;
  context.textBaseline = "middle";
  context.fillText(text, x, y);
}

function drawMenuTitle() {
  const pulse = game.reducedMotion ? 0 : Math.sin(game.elapsedTime * 1.3) * 2;
  context.save();
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.shadowColor = "rgba(225, 146, 50, 0.62)";
  context.shadowBlur = game.reducedMotion ? 15 : 19 + Math.sin(game.elapsedTime * 1.3) * 4;
  context.fillStyle = "#f4d293";
  context.font = '700 38px Georgia, "Times New Roman", serif';
  context.fillText("AMBER CAVERN", LOGICAL_WIDTH / 2, 185 + pulse);
  context.fillStyle = "#e9b86c";
  context.font = '600 23px "Segoe UI", sans-serif';
  context.letterSpacing = "0.28em";
  context.fillText("CENTRIFUGE", LOGICAL_WIDTH / 2, 226 + pulse);
  context.restore();
}

function drawMenuScreen() {
  drawMenuTitle();
  drawText("AN EXPEDITION INTO THE HEART OF THE CAVERN", 640, 270, 11, "#b49a78", 400);

  if (game.activeDialog === "HELP") {
    drawHelpDialog();
    return;
  }
  if (game.activeDialog === "SETTINGS") {
    drawSettingsDialog();
    return;
  }

  drawButton({
    id: "play",
    label: "PLAY GAME",
    x: 490,
    y: 322,
    width: 300,
    height: 54,
    onClick: () => game.setState(GAME_STATES.LEVEL_SELECT),
  });
  drawButton({
    id: "help",
    label: "HOW TO PLAY",
    x: 490,
    y: 389,
    width: 300,
    height: 50,
    variant: "secondary",
    onClick: () => {
      game.activeDialog = "HELP";
      game.input.focusedButton = 0;
    },
  });
  drawButton({
    id: "settings",
    label: "SETTINGS",
    x: 490,
    y: 452,
    width: 300,
    height: 50,
    variant: "secondary",
    onClick: () => {
      game.activeDialog = "SETTINGS";
      game.input.focusedButton = 0;
    },
  });
  drawButton({
    id: "sound",
    label: `SOUND ${game.soundEnabled ? "ON" : "OFF"}`,
    x: 1018,
    y: 34,
    width: 208,
    height: 42,
    variant: "secondary",
    onClick: toggleSound,
  });
  drawText(`EXPEDITION RECORD  ${game.unlockedLevel} / ${LEVELS.length}`, 640, 550, 11, "#a58b68", 500);
  drawText("PRESS ENTER TO BEGIN", 640, 588, 10, "#786852", 400);
}

function drawDialogFrame(title, subtitle) {
  context.save();
  context.fillStyle = "rgba(8, 7, 6, 0.76)";
  context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  roundRectPath(320, 155, 640, 410, 14);
  context.fillStyle = "rgba(30, 23, 17, 0.97)";
  context.fill();
  context.strokeStyle = "rgba(218, 158, 76, 0.68)";
  context.lineWidth = 1.5;
  context.stroke();
  drawText(title, 640, 208, 25, "#f0cf91", 600);
  drawText(subtitle, 640, 246, 12, "#a98e6b", 400);
  context.restore();
}

function drawHelpDialog() {
  drawDialogFrame("HOW TO PLAY", "A FEW NOTES BEFORE YOU DESCEND");
  drawText("Choose any unlocked expedition to enter the cavern.", 640, 310, 15, "#e1c49a");
  drawText("Use the on-screen controls to complete this prototype run.", 640, 350, 15, "#e1c49a");
  drawText("Press ESC to pause during an expedition.", 640, 390, 15, "#e1c49a");
  drawText("Complete a level to unlock the next cavern.", 640, 430, 15, "#e1c49a");
  drawButton({
    id: "close-help",
    label: "BACK TO MENU",
    x: 490,
    y: 480,
    width: 300,
    height: 52,
    onClick: () => { game.activeDialog = null; },
  });
}

function drawSettingsDialog() {
  drawDialogFrame("SETTINGS", "TUNE YOUR EXPEDITION");
  drawText("Reduce ambient movement and particle drift.", 640, 320, 14, "#d4bd9a");
  drawButton({
    id: "motion",
    label: `AMBIENT MOTION: ${game.reducedMotion ? "REDUCED" : "FULL"}`,
    x: 430,
    y: 365,
    width: 420,
    height: 54,
    variant: "secondary",
    onClick: () => {
      game.reducedMotion = !game.reducedMotion;
    },
  });
  drawText("Sound toggles from the button in the main menu.", 640, 444, 12, "#a98e6b");
  drawButton({
    id: "close-settings",
    label: "BACK TO MENU",
    x: 490,
    y: 480,
    width: 300,
    height: 52,
    onClick: () => { game.activeDialog = null; },
  });
}

function drawLockIcon(x, y) {
  context.save();
  context.strokeStyle = "#917b60";
  context.lineWidth = 3;
  context.beginPath();
  context.arc(x, y - 4, 8, Math.PI, 0);
  context.lineTo(x + 8, y + 7);
  context.stroke();
  roundRectPath(x - 12, y + 1, 24, 20, 4);
  context.fillStyle = "#574632";
  context.fill();
  context.fillStyle = "#d4b47e";
  context.beginPath();
  context.arc(x, y + 10, 2, 0, Math.PI * 2);
  context.fill();
  context.restore();
}

function drawLevelCard(level, x, y, width, height) {
  const unlocked = level.number <= game.unlockedLevel;
  const bounds = { x, y, width, height };
  const buttonIndex = uiButtons.push({
    id: `level-${level.number}`,
    ...bounds,
    label: level.title,
    onClick: () => {
      if (!unlocked) {
        game.notice = `COMPLETE LEVEL ${level.number - 1} TO UNLOCK THIS EXPEDITION`;
        game.noticeTime = 2.5;
        return;
      }
      game.currentLevel = level.number;
      game.setState(GAME_STATES.INTRO);
    },
  }) - 1;
  const hovered = game.input.mouse.inside && isPointInside(game.input.mouse, bounds);
  const focused = !game.input.mouse.inside && game.input.focusedButton === buttonIndex;

  context.save();
  context.globalAlpha = unlocked ? 1 : 0.72;
  roundRectPath(x, y, width, height, 11);
  context.fillStyle = hovered || focused ? "rgba(77, 52, 31, 0.97)" : "rgba(33, 27, 21, 0.94)";
  context.fill();
  context.strokeStyle = hovered || focused
    ? "rgba(245, 190, 105, 0.95)"
    : unlocked ? "rgba(206, 145, 66, 0.65)" : "rgba(120, 99, 73, 0.38)";
  context.lineWidth = focused ? 2.5 : 1.2;
  context.stroke();

  drawText(`LEVEL ${String(level.number).padStart(2, "0")}`, x + 23, y + 28, 10, "#c89a5c", 600, "left");
  drawText(level.title, x + 23, y + 77, 17, unlocked ? "#f0dfc5" : "#a18f77", 600, "left");
  drawText(`DIFFICULTY  ${level.difficulty}`, x + 23, y + 112, 11, "#c6a579", 500, "left");
  context.strokeStyle = "rgba(211, 159, 91, 0.2)";
  context.beginPath();
  context.moveTo(x + 23, y + 137);
  context.lineTo(x + width - 23, y + 137);
  context.stroke();
  drawText(unlocked ? "ENTER EXPEDITION  ›" : "LOCKED", x + 23, y + 158, 10, unlocked ? "#dfad62" : "#82715c", 600, "left");
  if (!unlocked) drawLockIcon(x + width - 34, y + height / 2);
  context.restore();
}

function drawLevelSelectScreen() {
  drawText("SELECT YOUR EXPEDITION", 640, 88, 27, "#f0d39d", 600);
  drawText("FIVE DESCENTS. ONE CAVERN THAT NEVER STOPS TURNING.", 640, 119, 11, "#a58b68");

  const cardWidth = 330;
  const cardHeight = 178;
  const firstRow = [115, 475, 835];
  LEVELS.slice(0, 3).forEach((level, index) => {
    drawLevelCard(level, firstRow[index], 156, cardWidth, cardHeight);
  });
  drawLevelCard(LEVELS[3], 300, 363, cardWidth, cardHeight);
  drawLevelCard(LEVELS[4], 650, 363, cardWidth, cardHeight);

  drawButton({
    id: "back-menu",
    label: "BACK TO MENU",
    x: 115,
    y: 597,
    width: 205,
    height: 46,
    variant: "secondary",
    onClick: () => game.setState(GAME_STATES.MENU),
  });
  drawText(`UNLOCKED  ${game.unlockedLevel} / ${LEVELS.length}`, 1090, 620, 12, "#c6a579", 500);
  if (game.noticeTime > 0) drawText(game.notice, 640, 568, 11, "#e4b45f", 500);
}

function drawStatePanel(title, subtitle) {
  context.save();
  context.fillStyle = "rgba(10, 8, 6, 0.56)";
  context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  drawText(title, 640, 270, 32, "#f0d39d", 600);
  drawText(subtitle, 640, 315, 13, "#c0a37b");
  context.restore();
}

function drawIntroScreen() {
  const level = LEVELS[game.currentLevel - 1];
  context.save();
  context.fillStyle = "rgba(10, 8, 6, 0.48)";
  context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  drawText(`LEVEL ${String(level.number).padStart(2, "0")}`, 640, 280, 13, "#d49a4b", 600);
  drawText(level.title, 640, 326, 31, "#f0d39d", 600);
  drawText("PREPARING YOUR EXPEDITION...", 640, 367, 12, "#c0a37b");
  context.restore();
}

function drawPlayingScreen() {
  drawText(`EXPEDITION ${String(game.currentLevel).padStart(2, "0")}`, 640, 86, 13, "#e4b45f", 600);
  drawText(LEVELS[game.currentLevel - 1].title, 640, 117, 24, "#f0d39d", 600);
  drawText("The prototype expedition is ready. Complete this demo run to record a clear.", 640, 151, 12, "#c0a37b");
  drawButton({
    id: "complete-level",
    label: "COMPLETE DEMO RUN",
    x: 490,
    y: 568,
    width: 300,
    height: 56,
    onClick: () => { game.completeLevel(); },
  });
  drawText("ESC  ·  PAUSE", 640, 650, 10, "#9d8567");
}

function drawPausedScreen() {
  drawStatePanel("EXPEDITION PAUSED", "YOUR PLACE IN THE CAVERN IS SAFE");
  drawButton({
    id: "resume",
    label: "RESUME EXPEDITION",
    x: 490,
    y: 377,
    width: 300,
    height: 52,
    onClick: () => game.setState(GAME_STATES.PLAYING),
  });
  drawButton({
    id: "pause-level-select",
    label: "LEVEL SELECT",
    x: 490,
    y: 441,
    width: 300,
    height: 48,
    variant: "secondary",
    onClick: () => game.setState(GAME_STATES.LEVEL_SELECT),
  });
}

function drawLevelCompleteScreen() {
  const hasNextLevel = game.currentLevel < LEVELS.length;
  drawStatePanel(
    "LEVEL COMPLETE",
    `LEVEL ${game.currentLevel} CLEARED  ·  ${game.unlockedLevel} OF ${LEVELS.length} EXPEDITIONS UNLOCKED`,
  );
  if (hasNextLevel) {
    drawButton({
      id: "next-level",
      label: `DESCEND TO LEVEL ${game.currentLevel + 1}`,
      x: 450,
      y: 375,
      width: 380,
      height: 52,
      onClick: () => {
        game.currentLevel += 1;
        game.setState(GAME_STATES.INTRO);
      },
    });
  }
  drawButton({
    id: "complete-level-select",
    label: "LEVEL SELECT",
    x: 490,
    y: hasNextLevel ? 440 : 400,
    width: 300,
    height: 48,
    variant: "secondary",
    onClick: () => game.setState(GAME_STATES.LEVEL_SELECT),
  });
  drawButton({
    id: "complete-menu",
    label: "MAIN MENU",
    x: 490,
    y: hasNextLevel ? 500 : 460,
    width: 300,
    height: 46,
    variant: "secondary",
    onClick: () => game.setState(GAME_STATES.MENU),
  });
}

function drawGameOverScreen() {
  drawStatePanel("EXPEDITION ENDED", "THE CAVERN WILL BE HERE WHEN YOU ARE READY");
  drawButton({
    id: "game-over-level-select",
    label: "TRY ANOTHER EXPEDITION",
    x: 455,
    y: 385,
    width: 370,
    height: 52,
    onClick: () => game.setState(GAME_STATES.LEVEL_SELECT),
  });
  drawButton({
    id: "game-over-menu",
    label: "MAIN MENU",
    x: 490,
    y: 450,
    width: 300,
    height: 48,
    variant: "secondary",
    onClick: () => game.setState(GAME_STATES.MENU),
  });
}

// Draw a complete frame without resizing the backing canvas, which avoids resize flicker.
function render() {
  if (!context) return;

  context.drawImage(environmentCanvas, 0, 0);
  drawDustParticles();
  drawCentrifugeEmblem();
  uiButtons = [];

  switch (game.state) {
    case GAME_STATES.MENU:
      drawMenuScreen();
      break;
    case GAME_STATES.LEVEL_SELECT:
      drawLevelSelectScreen();
      break;
    case GAME_STATES.INTRO:
      drawIntroScreen();
      break;
    case GAME_STATES.PLAYING:
      drawPlayingScreen();
      break;
    case GAME_STATES.PAUSED:
      drawPausedScreen();
      break;
    case GAME_STATES.LEVEL_COMPLETE:
      drawLevelCompleteScreen();
      break;
    case GAME_STATES.GAME_OVER:
      drawGameOverScreen();
      break;
    default:
      break;
  }

  updateCanvasCursor();
}

function update(deltaTime) {
  game.elapsedTime += deltaTime;
  game.stateTime += deltaTime;
  updateDustParticles(deltaTime);
  game.noticeTime = Math.max(0, game.noticeTime - deltaTime);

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

function playUiSound(frequency = 520) {
  if (!game.soundEnabled) return;
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    console.warn("Web Audio is unavailable; UI sounds cannot be played.");
    return;
  }

  if (!game.audioContext) game.audioContext = new AudioContextConstructor();
  const audio = game.audioContext;
  const playTone = () => {
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    const now = audio.currentTime;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.72, now + 0.1);
    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    oscillator.connect(gain);
    gain.connect(audio.destination);
    oscillator.start(now);
    oscillator.stop(now + 0.13);
  };

  if (audio.state === "suspended") {
    audio.resume().then(playTone).catch((error) => {
      console.error("Unable to resume UI audio.", error);
    });
  } else {
    playTone();
  }
}

function toggleSound() {
  game.soundEnabled = !game.soundEnabled;
}

function activateButton(button) {
  if (!button) return;

  if (button.id === "sound") {
    if (game.soundEnabled) playUiSound();
    button.onClick();
    if (game.soundEnabled) playUiSound(720);
    return;
  }

  button.onClick();
  playUiSound();
}

function findButtonAtPointer() {
  for (let index = uiButtons.length - 1; index >= 0; index -= 1) {
    if (isPointInside(game.input.mouse, uiButtons[index])) return uiButtons[index];
  }
  return null;
}

function updateCanvasCursor() {
  if (!canvas) return;
  canvas.style.cursor = game.input.mouse.inside && findButtonAtPointer() ? "pointer" : "default";
}

function moveButtonFocus(direction) {
  if (uiButtons.length === 0) return;
  game.input.focusedButton = (
    game.input.focusedButton + direction + uiButtons.length
  ) % uiButtons.length;
  game.input.mouse.inside = false;
  updateCanvasCursor();
}

function handleKeyDown(event) {
  game.input.keys.add(event.code);
  if (event.repeat) return;

  if (event.code === "Escape") {
    if (game.activeDialog) {
      game.activeDialog = null;
      game.input.focusedButton = 0;
    } else if (game.state === GAME_STATES.PLAYING) {
      game.setState(GAME_STATES.PAUSED);
    } else if (game.state === GAME_STATES.PAUSED) {
      game.setState(GAME_STATES.PLAYING);
    } else if (game.state === GAME_STATES.LEVEL_SELECT) {
      game.setState(GAME_STATES.MENU);
    } else if (game.state === GAME_STATES.LEVEL_COMPLETE || game.state === GAME_STATES.GAME_OVER) {
      game.setState(GAME_STATES.LEVEL_SELECT);
    } else {
      return;
    }
    event.preventDefault();
    return;
  }

  if (event.code === "Tab" || event.code === "ArrowDown" || event.code === "ArrowRight") {
    moveButtonFocus(event.shiftKey && event.code === "Tab" ? -1 : 1);
    event.preventDefault();
    return;
  }

  if (event.code === "ArrowUp" || event.code === "ArrowLeft") {
    moveButtonFocus(-1);
    event.preventDefault();
    return;
  }

  if (event.code === "KeyC" && game.state === GAME_STATES.PLAYING) {
    if (game.completeLevel()) playUiSound(760);
    event.preventDefault();
    return;
  }

  if (event.code === "Enter" || event.code === "Space") {
    activateButton(uiButtons[game.input.focusedButton] || uiButtons[0]);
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
  game.input.mouse.inside = true;
}

function handleMouseMove(event) {
  updateMousePosition(event);
  updateCanvasCursor();
}

function handleMouseDown(event) {
  updateMousePosition(event);
  game.input.mouse.isDown = true;
  canvas.focus();
}

function handleMouseUp(event) {
  if (event.type === "mouseleave") {
    game.input.mouse.inside = false;
    updateCanvasCursor();
  } else {
    updateMousePosition(event);
  }
  game.input.mouse.isDown = false;
}

function handleCanvasClick(event) {
  updateMousePosition(event);
  activateButton(findButtonAtPointer());
}

function clearInput() {
  game.input.keys.clear();
  game.input.mouse.isDown = false;
  game.input.mouse.inside = false;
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
