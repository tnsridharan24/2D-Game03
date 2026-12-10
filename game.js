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

const LEVEL_ONE_ORES = Object.freeze([
  Object.freeze({ name: "Amber Dust", density: "light", node: 0 }),
  Object.freeze({ name: "Ember Stone", density: "heavy", node: 2 }),
  Object.freeze({ name: "Copper Resin", density: "medium", node: 1 }),
  Object.freeze({ name: "Light Crystal", density: "light", node: 1 }),
  Object.freeze({ name: "Dense Shard", density: "heavy", node: 0 }),
  Object.freeze({ name: "Amber Pebble", density: "medium", node: 2 }),
  Object.freeze({ name: "Sunlit Ore", density: "light", node: 2 }),
  Object.freeze({ name: "Core Fragment", density: "heavy", node: 1 }),
  Object.freeze({ name: "Vein Crystal", density: "medium", node: 0 }),
  Object.freeze({ name: "Cavern Amber", density: "medium", node: 2 }),
]);

const LEVEL_ONE_TARGET = 10;
const LEVEL_ONE_MAX_MISTAKES = 3;

const LEVEL_TWO_ORES = Object.freeze([
  Object.freeze({ name: "Amber Dust", density: "light", node: 0 }),
  Object.freeze({ name: "Ember Stone", density: "heavy", node: 2 }),
  Object.freeze({ name: "Copper Resin", density: "medium", node: 1 }),
  Object.freeze({ name: "Light Crystal", density: "light", node: 1 }),
  Object.freeze({ name: "Dense Shard", density: "heavy", node: 0 }),
  Object.freeze({ name: "Amber Pebble", density: "medium", node: 2 }),
  Object.freeze({ name: "Sunlit Ore", density: "light", node: 2 }),
  Object.freeze({ name: "Core Fragment", density: "heavy", node: 1 }),
  Object.freeze({ name: "Vein Crystal", density: "medium", node: 0 }),
  Object.freeze({ name: "Cavern Amber", density: "medium", node: 2 }),
  Object.freeze({ name: "Resin Vein Shard", density: "medium", node: 1 }),
  Object.freeze({ name: "Amber Flake", density: "light", node: 0 }),
  Object.freeze({ name: "Hardened Geode", density: "heavy", node: 2 }),
  Object.freeze({ name: "Glow Crystal", density: "light", node: 2 }),
  Object.freeze({ name: "Resin Heart", density: "heavy", node: 1 }),
]);

const LEVEL_TWO_TARGET = 15;
const LEVEL_TWO_MAX_ERRORS = 5;

const LEVEL_THREE_ORES = Object.freeze([
  Object.freeze({ name: "Resin Vein Shard", density: "medium", node: 1 }),
  Object.freeze({ name: "Amber Flake", density: "light", node: 0 }),
  Object.freeze({ name: "Hardened Geode", density: "heavy", node: 2 }),
  Object.freeze({ name: "Glow Crystal", density: "light", node: 2 }),
  Object.freeze({ name: "Resin Heart", density: "heavy", node: 1 }),
  Object.freeze({ name: "Copper Bloom", density: "medium", node: 0 }),
  Object.freeze({ name: "Cavern Pollen", density: "light", node: 1 }),
  Object.freeze({ name: "Deepstone", density: "heavy", node: 0 }),
  Object.freeze({ name: "Amber Kernel", density: "medium", node: 2 }),
  Object.freeze({ name: "Sun Crystal", density: "light", node: 0 }),
  Object.freeze({ name: "Resin Fossil", density: "heavy", node: 2 }),
  Object.freeze({ name: "Vein Opal", density: "medium", node: 1 }),
  Object.freeze({ name: "Dust Pearl", density: "light", node: 2 }),
  Object.freeze({ name: "Iron Amber", density: "heavy", node: 1 }),
  Object.freeze({ name: "Resin Bloom", density: "medium", node: 0 }),
  Object.freeze({ name: "Lumen Chip", density: "light", node: 1 }),
  Object.freeze({ name: "Cobalt Core", density: "heavy", node: 0 }),
  Object.freeze({ name: "Amber Lens", density: "medium", node: 2 }),
  Object.freeze({ name: "Soft Crystal", density: "light", node: 0 }),
  Object.freeze({ name: "Awakening Nugget", density: "heavy", node: 2 }),
]);

const LEVEL_THREE_TARGET = 20;
const LEVEL_THREE_MAX_ERRORS = 5;
const LEVEL_THREE_START_PRESSURE = 15;
const LEVEL_THREE_CRITICAL_PRESSURE = 100;
const LEVEL_THREE_DANGER_PRESSURE = 70;
const LEVEL_THREE_RESIN_HIT_PRESSURE = 24;
const LEVEL_THREE_SUCCESS_PRESSURE_REDUCTION = 5;
const LEVEL_THREE_ORE_TIME_LIMIT = 18;

const LEVEL_FOUR_ORES = Object.freeze([
  Object.freeze({ name: "Gearstone", density: "heavy", node: 0, machine: 0 }),
  Object.freeze({ name: "Copper Flake", density: "light", node: 1, machine: 1 }),
  Object.freeze({ name: "Iron Vein", density: "medium", node: 2, machine: 2 }),
  Object.freeze({ name: "Amber Gear", density: "heavy", node: 1, machine: 2 }),
  Object.freeze({ name: "Quartz Dust", density: "light", node: 0, machine: 1 }),
  Object.freeze({ name: "Deep Copper", density: "medium", node: 1, machine: 0 }),
  Object.freeze({ name: "Crank Crystal", density: "heavy", node: 2, machine: 1 }),
  Object.freeze({ name: "Lumen Sand", density: "light", node: 2, machine: 0 }),
  Object.freeze({ name: "Cavern Steel", density: "medium", node: 0, machine: 2 }),
  Object.freeze({ name: "Amber Chip", density: "light", node: 1, machine: 0 }),
  Object.freeze({ name: "Furnace Stone", density: "heavy", node: 0, machine: 2 }),
  Object.freeze({ name: "Resin Pebble", density: "medium", node: 2, machine: 1 }),
  Object.freeze({ name: "Glow Shard", density: "light", node: 0, machine: 2 }),
  Object.freeze({ name: "Iron Heart", density: "heavy", node: 1, machine: 0 }),
  Object.freeze({ name: "Copper Bloom", density: "medium", node: 1, machine: 2 }),
  Object.freeze({ name: "Crystal Dust", density: "light", node: 2, machine: 1 }),
  Object.freeze({ name: "Basalt Core", density: "heavy", node: 2, machine: 0 }),
  Object.freeze({ name: "Amber Sliver", density: "medium", node: 0, machine: 1 }),
  Object.freeze({ name: "Lumen Pearl", density: "light", node: 1, machine: 2 }),
  Object.freeze({ name: "Iron Geode", density: "heavy", node: 0, machine: 1 }),
  Object.freeze({ name: "Vein Opal", density: "medium", node: 2, machine: 0 }),
  Object.freeze({ name: "Soft Crystal", density: "light", node: 0, machine: 0 }),
  Object.freeze({ name: "Forge Nugget", density: "heavy", node: 1, machine: 1 }),
  Object.freeze({ name: "Amber Kernel", density: "medium", node: 1, machine: 2 }),
  Object.freeze({ name: "Centrifuge Core", density: "heavy", node: 2, machine: 2 }),
]);

const LEVEL_FOUR_TARGET = 25;
const LEVEL_FOUR_MAX_ERRORS = 5;
const LEVEL_FOUR_ORE_TIME_LIMIT = 18;
const LEVEL_FOUR_REPAIR_DURATION = 2.5;
const LEVEL_FOUR_REPAIR_AMOUNT = 50;
const LEVEL_FOUR_FAULT_DAMAGE = 25;
const LEVEL_FOUR_FAULT_DAMAGE_RATE = 6;
const LEVEL_FOUR_WRONG_DAMAGE = 12;

const LEVEL_FIVE_ORES = Object.freeze(Array.from({ length: 30 }, (_, index) => {
  const source = index % 2 === 0
    ? LEVEL_FOUR_ORES[index % LEVEL_FOUR_ORES.length]
    : LEVEL_THREE_ORES[index % LEVEL_THREE_ORES.length];
  return Object.freeze({
    name: source.name,
    density: source.density,
    node: source.node,
    machine: index % 3,
  });
}));

const LEVEL_FIVE_TARGET = 30;
const LEVEL_FIVE_STAGE_SIZE = 10;
const LEVEL_FIVE_ORE_TIME_LIMIT = 18;
const LEVEL_FIVE_START_PRESSURE = 15;
const LEVEL_FIVE_RESIN_HIT_PRESSURE = 22;
const LEVEL_FIVE_RESIN_STABILITY_LOSS = 15;
const LEVEL_FIVE_WRONG_STABILITY_LOSS = 5;
const LEVEL_FIVE_MISSED_STABILITY_LOSS = 3;
const LEVEL_FIVE_DANGER_STABILITY = 40;
const LEVEL_FIVE_CRITICAL_PRESSURE = 100;
const LEVEL_FIVE_REPAIR_DURATION = LEVEL_FOUR_REPAIR_DURATION;
const LEVEL_FIVE_REPAIR_AMOUNT = LEVEL_FOUR_REPAIR_AMOUNT;
const LEVEL_FIVE_FAULT_DAMAGE = LEVEL_FOUR_FAULT_DAMAGE;
const LEVEL_FIVE_FAULT_DAMAGE_RATE = LEVEL_FOUR_FAULT_DAMAGE_RATE;
const ORE_DENSITY_VISUALS = Object.freeze({
  light: Object.freeze({ radius: 9, color: "#f5d992" }),
  medium: Object.freeze({ radius: 13, color: "#d99742" }),
  heavy: Object.freeze({ radius: 17, color: "#d66e39" }),
});
const GAME_SOUND_EFFECTS = Object.freeze({
  oreCollection: [
    { delay: 0, startFrequency: 590, endFrequency: 790, duration: 0.12, waveform: "triangle", volume: 0.04 },
    { delay: 0.09, startFrequency: 790, endFrequency: 1050, duration: 0.16, waveform: "sine", volume: 0.04 },
  ],
  incorrect: [
    { delay: 0, startFrequency: 245, endFrequency: 165, duration: 0.14, waveform: "triangle", volume: 0.042 },
    { delay: 0.1, startFrequency: 155, endFrequency: 112, duration: 0.16, waveform: "sawtooth", volume: 0.028 },
  ],
  conveyorReversal: [
    { delay: 0, startFrequency: 310, endFrequency: 540, duration: 0.18, waveform: "triangle", volume: 0.035 },
    { delay: 0.13, startFrequency: 520, endFrequency: 280, duration: 0.22, waveform: "sawtooth", volume: 0.026 },
  ],
  resinImpact: [
    { delay: 0, startFrequency: 118, endFrequency: 48, duration: 0.25, waveform: "sine", volume: 0.055 },
    { delay: 0.025, startFrequency: 360, endFrequency: 145, duration: 0.19, waveform: "triangle", volume: 0.036 },
  ],
  repairStart: [
    { delay: 0, startFrequency: 275, endFrequency: 380, duration: 0.12, waveform: "triangle", volume: 0.03 },
    { delay: 0.12, startFrequency: 390, endFrequency: 520, duration: 0.15, waveform: "sine", volume: 0.032 },
  ],
  repairComplete: [
    { delay: 0, startFrequency: 470, endFrequency: 560, duration: 0.14, waveform: "sine", volume: 0.038 },
    { delay: 0.12, startFrequency: 620, endFrequency: 740, duration: 0.16, waveform: "sine", volume: 0.042 },
    { delay: 0.25, startFrequency: 800, endFrequency: 1000, duration: 0.22, waveform: "triangle", volume: 0.044 },
  ],
  victory: [
    { delay: 0, startFrequency: 523, endFrequency: 523, duration: 0.16, waveform: "sine", volume: 0.04 },
    { delay: 0.13, startFrequency: 659, endFrequency: 659, duration: 0.16, waveform: "sine", volume: 0.042 },
    { delay: 0.26, startFrequency: 784, endFrequency: 784, duration: 0.18, waveform: "sine", volume: 0.044 },
    { delay: 0.41, startFrequency: 1047, endFrequency: 1047, duration: 0.32, waveform: "triangle", volume: 0.046 },
  ],
  finalVictory: [
    { delay: 0.18, startFrequency: 392, endFrequency: 392, duration: 0.2, waveform: "sine", volume: 0.038 },
    { delay: 0.36, startFrequency: 523, endFrequency: 523, duration: 0.2, waveform: "sine", volume: 0.04 },
    { delay: 0.54, startFrequency: 659, endFrequency: 659, duration: 0.2, waveform: "sine", volume: 0.042 },
    { delay: 0.72, startFrequency: 784, endFrequency: 784, duration: 0.22, waveform: "triangle", volume: 0.044 },
    { delay: 0.92, startFrequency: 1047, endFrequency: 1047, duration: 0.42, waveform: "triangle", volume: 0.048 },
  ],
});
const FINAL_COMPLETED_STORAGE_KEY = "amberCavern.completed";
const FINAL_SCORE_STORAGE_KEY = "amberCavern.finalScore";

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

function createOreRun(ores) {
  const run = ores.map((ore) => ({ ...ore }));
  for (let index = run.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [run[index], run[swapIndex]] = [run[swapIndex], run[index]];
  }

  return run.map((ore) => ({
    ...ore,
    spawnX: 350 + Math.random() * 580,
    spawnY: 265 + Math.random() * 50,
  }));
}

function startOreAnimation() {
  game.oreAnimationStartedAt = game.elapsedTime;
}

function clearCentrifugeActivation() {
  game.centrifuge.activationStartedAt = -Infinity;
  game.centrifuge.activationNode = 0;
  game.centrifuge.activationDrum = null;
  game.centrifuge.activationResult = "";
}

function triggerCentrifugeActivation(result) {
  const centrifuge = game.centrifuge;
  centrifuge.activationStartedAt = game.elapsedTime;
  centrifuge.activationNode = centrifuge.selectedNode;
  centrifuge.activationDrum = centrifuge.selectedDrum;
  centrifuge.activationResult = result;
}

function loadFinalRecord() {
  try {
    return {
      completed: window.localStorage.getItem(FINAL_COMPLETED_STORAGE_KEY) === "true",
      highScore: Math.max(0, Number(window.localStorage.getItem(FINAL_SCORE_STORAGE_KEY)) || 0),
    };
  } catch (error) {
    console.error("Unable to load Amber Cavern final record.", error);
    return { completed: false, highScore: 0 };
  }
}

const canvas = document.querySelector("#gameCanvas");
const context = canvas?.getContext("2d", { alpha: false });
const hudElements = {
  container: document.querySelector("#gameHud"),
  objective: document.querySelector("#objectiveHud"),
  depth: document.querySelector("#depthHud"),
  ore: document.querySelector("#oreHud"),
  errors: document.querySelector("#errorsHud"),
  errorsCard: document.querySelector("#errorsHudCard"),
  timer: document.querySelector("#timerHud"),
  condition: document.querySelector("#conditionHud"),
  conditionLabel: document.querySelector("#conditionHudLabel"),
  conditionCard: document.querySelector("#conditionHudCard"),
  machines: document.querySelector("#machineHud"),
  machineCard: document.querySelector("#machineHudCard"),
};
let environmentCanvas = null;
let dustParticles = [];
let uiButtons = [];

const game = {
  state: GAME_STATES.MENU,
  elapsedTime: 0,
  stateTime: 0,
  runElapsedTime: 0,
  lastFrameTime: 0,
  animationFrameId: null,
  currentLevel: 1,
  unlockedLevel: loadUnlockedLevel(),
  oreAnimationStartedAt: 0,
  soundEnabled: true,
  reducedMotion: false,
  activeDialog: null,
  notice: "",
  noticeTime: 0,
  audioContext: null,
  centrifuge: {
    selectedNode: 0,
    selectedDrum: null,
    activationCooldown: 0,
    activationStartedAt: -Infinity,
    activationNode: 0,
    activationDrum: null,
    activationResult: "",
    feedbackTime: 0,
    feedbackText: "",
    feedbackKind: "",
    densityFeedback: null,
  },
  levelOne: {
    oreIndex: 0,
    oreRun: [],
    collected: 0,
    mistakes: 0,
    runTime: 0,
    finalScore: 0,
    scoreBreakdown: null,
  },
  levelTwo: {
    oreIndex: 0,
    oreRun: [],
    collected: 0,
    mistakes: 0,
    missed: 0,
    runTime: 0,
    finalScore: 0,
    scoreBreakdown: null,
    conveyorDirection: 1,
    conveyorActivations: 0,
    conveyorReversalStartedAt: -Infinity,
    warningText: "",
    warningTime: 0,
  },
  levelThree: {
    oreIndex: 0,
    oreRun: [],
    collected: 0,
    mistakes: 0,
    missed: 0,
    runTime: 0,
    finalScore: 0,
    scoreBreakdown: null,
    oreTimeRemaining: LEVEL_THREE_ORE_TIME_LIMIT,
    resinPressure: LEVEL_THREE_START_PRESSURE,
    resinSpawnTimer: 1.8,
    resinDrops: [],
    resinParticles: [],
    resinImpacts: [],
    hitFlashTime: 0,
    feedbackText: "",
    feedbackTime: 0,
  },
  levelFour: {
    oreIndex: 0,
    oreRun: [],
    collected: 0,
    mistakes: 0,
    missed: 0,
    runTime: 0,
    finalScore: 0,
    scoreBreakdown: null,
    oreTimeRemaining: LEVEL_FOUR_ORE_TIME_LIMIT,
    selectedMachine: 0,
    machines: [],
    breakdownTimer: 8,
    repairMachineIndex: null,
    repairProgress: 0,
    sparks: [],
    warningText: "",
    warningTime: 0,
  },
  levelFive: {
    oreIndex: 0,
    oreRun: [],
    collected: 0,
    mistakes: 0,
    missed: 0,
    runTime: 0,
    scoreBreakdown: null,
    oreTimeRemaining: LEVEL_FIVE_ORE_TIME_LIMIT,
    coreStability: 100,
    resinPressure: LEVEL_FIVE_START_PRESSURE,
    resinSpawnTimer: 1.8,
    resinDrops: [],
    resinParticles: [],
    resinImpacts: [],
    hitFlashTime: 0,
    stageTwoActivations: 0,
    conveyorDirection: 1,
    conveyorReversalStartedAt: -Infinity,
    selectedMachine: 0,
    machines: [],
    breakdownTimer: 8,
    repairMachineIndex: null,
    repairProgress: 0,
    sparks: [],
    coreParticles: [],
    extractionTime: 0,
    finalScore: 0,
    warningText: "",
    warningTime: 0,
  },
  finalRecord: loadFinalRecord(),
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

    finalizeCurrentRun(true);
    this.unlockedLevel = Math.min(
      LEVELS.length,
      Math.max(this.unlockedLevel, this.currentLevel + 1),
    );
    saveUnlockedLevel();
    this.setState(GAME_STATES.LEVEL_COMPLETE);
    playGameSound(this.currentLevel === 5 ? "finalVictory" : "victory");
    return true;
  },

  failLevel() {
    if (this.state !== GAME_STATES.PLAYING) return false;
    finalizeCurrentRun(false);
    this.setState(GAME_STATES.GAME_OVER);
    return true;
  },
};

function getCurrentRunRecord() {
  switch (game.currentLevel) {
    case 1:
      return { level: game.levelOne, target: LEVEL_ONE_TARGET };
    case 2:
      return { level: game.levelTwo, target: LEVEL_TWO_TARGET };
    case 3:
      return { level: game.levelThree, target: LEVEL_THREE_TARGET };
    case 4:
      return { level: game.levelFour, target: LEVEL_FOUR_TARGET };
    case 5:
      return { level: game.levelFive, target: LEVEL_FIVE_TARGET };
    default:
      return null;
  }
}

function resetRunStats(level) {
  game.runElapsedTime = 0;
  level.runTime = 0;
  level.finalScore = 0;
  level.scoreBreakdown = null;
}

function finalizeCurrentRun(completed) {
  const record = getCurrentRunRecord();
  if (!record) return;

  const { level } = record;
  level.runTime = Math.max(0, game.runElapsedTime);
  const orePoints = level.collected * 100;
  const timeBonus = completed
    ? Math.round(1000 / (1 + level.runTime / 60))
    : 0;
  const stabilityBonus = game.currentLevel === 5
    ? Math.round(level.coreStability * 8)
    : 0;
  const penalties = level.mistakes * 40 + (level.missed || 0) * 30;
  level.scoreBreakdown = { orePoints, timeBonus, stabilityBonus, penalties };
  level.finalScore = Math.max(
    0,
    orePoints + timeBonus + stabilityBonus - penalties,
  );
}

function formatRunTime(seconds) {
  const totalSeconds = Math.floor(Math.max(0, seconds));
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${remainingSeconds}`;
}

function setHudText(element, value) {
  if (element && element.textContent !== value) element.textContent = value;
}

function updateGameHud() {
  const { container } = hudElements;
  if (!container) return;

  const isPlaying = game.state === GAME_STATES.PLAYING;
  if (container.hidden === isPlaying) container.hidden = !isPlaying;
  if (!isPlaying) return;

  const record = getCurrentRunRecord();
  const run = record ? record.level : null;
  let objective = "Expedition objective unavailable.";
  let oreProgress = "—";
  let errors = "—";
  let timer = `RUN ${formatRunTime(game.runElapsedTime)}`;
  let conditionLabel = "";
  let condition = "";
  let showCondition = false;
  let machines = "";
  let showMachines = false;
  let errorsWarning = false;
  let conditionWarning = false;
  let machineWarning = false;

  if (game.currentLevel === 1) {
    objective = `Match the required node and density · Process ${LEVEL_ONE_TARGET} ores · ${LEVEL_ONE_MAX_MISTAKES} mistakes maximum`;
    oreProgress = `${game.levelOne.collected} / ${LEVEL_ONE_TARGET} processed`;
    errors = `${game.levelOne.mistakes} / ${LEVEL_ONE_MAX_MISTAKES} mistakes`;
    errorsWarning = game.levelOne.mistakes >= LEVEL_ONE_MAX_MISTAKES - 1;
  } else if (game.currentLevel === 2) {
    const level = game.levelTwo;
    const totalErrors = level.mistakes + level.missed;
    const activationsToReverse = 3 - level.conveyorActivations % 3;
    objective = `Match node and density · Process ${LEVEL_TWO_TARGET} ores · ${LEVEL_TWO_MAX_ERRORS} errors maximum · Conveyor reverses every third activation`;
    oreProgress = `${level.collected} / ${LEVEL_TWO_TARGET} processed`;
    errors = `${level.mistakes} wrong · ${level.missed} missed · ${totalErrors} / ${LEVEL_TWO_MAX_ERRORS}`;
    conditionLabel = "CONVEYOR DIRECTION";
    condition = `${level.conveyorDirection > 0 ? "FORWARD" : "REVERSE"} · REVERSES IN ${activationsToReverse}`;
    showCondition = true;
    errorsWarning = totalErrors >= LEVEL_TWO_MAX_ERRORS - 1;
    conditionWarning = level.warningTime > 0;
  } else if (game.currentLevel === 3) {
    const level = game.levelThree;
    const totalErrors = level.mistakes + level.missed;
    objective = `Process ${LEVEL_THREE_TARGET} ores · Keep resin below 100% · ${LEVEL_THREE_MAX_ERRORS} errors maximum`;
    oreProgress = `${level.collected} / ${LEVEL_THREE_TARGET} processed`;
    errors = `${level.mistakes} wrong · ${level.missed} missed · ${totalErrors} / ${LEVEL_THREE_MAX_ERRORS}`;
    timer += ` · ORE ${Math.ceil(level.oreTimeRemaining)}s`;
    conditionLabel = "RESIN PRESSURE";
    condition = `${level.resinPressure}% / 100%`;
    showCondition = true;
    errorsWarning = totalErrors >= LEVEL_THREE_MAX_ERRORS - 1;
    conditionWarning = level.resinPressure >= LEVEL_THREE_DANGER_PRESSURE;
  } else if (game.currentLevel === 4) {
    const level = game.levelFour;
    const totalErrors = level.mistakes + level.missed;
    objective = `Process ${LEVEL_FOUR_TARGET} ores · Repair faults before damage reaches 100% · ${LEVEL_FOUR_MAX_ERRORS} errors maximum`;
    oreProgress = `${level.collected} / ${LEVEL_FOUR_TARGET} processed`;
    errors = `${level.mistakes} wrong · ${level.missed} missed · ${totalErrors} / ${LEVEL_FOUR_MAX_ERRORS}`;
    timer += ` · ORE ${Math.ceil(level.oreTimeRemaining)}s`;
    showMachines = true;
    errorsWarning = totalErrors >= LEVEL_FOUR_MAX_ERRORS - 1;
    machineWarning = level.machines.some((machine) => machine.malfunctioning || machine.damage >= 70);
    machines = formatMachineHud(level);
  } else if (game.currentLevel === 5) {
    const level = game.levelFive;
    const stage = getLevelFiveStage();
    const stageObjective = stage === 1
      ? "Match node and density"
      : stage === 2
        ? "Match node and density · Conveyor reverses every third activation"
        : "Match node and density · Avoid resin · Repair damaged machines";
    objective = `Stage ${stage} of 3 · ${stageObjective} · ${LEVEL_FIVE_TARGET} ores total`;
    oreProgress = `Stage ${level.collected % LEVEL_FIVE_STAGE_SIZE} / ${LEVEL_FIVE_STAGE_SIZE} · Total ${level.collected} / ${LEVEL_FIVE_TARGET}`;
    errors = `${level.mistakes} wrong · ${level.missed} missed`;
    timer += ` · ORE ${Math.ceil(level.oreTimeRemaining)}s`;
    conditionLabel = "CORE STABILITY / RESIN";
    condition = `CORE ${level.coreStability}% · RESIN ${level.resinPressure}%`;
    showCondition = true;
    conditionWarning = level.coreStability <= LEVEL_FIVE_DANGER_STABILITY
      || level.resinPressure >= LEVEL_FIVE_CRITICAL_PRESSURE * 0.7;
    if (stage === 3) {
      showMachines = true;
      machineWarning = level.machines.some((machine) => machine.malfunctioning || machine.damage >= 70);
      machines = formatMachineHud(level);
    }
  }

  if (!run) {
    oreProgress = "—";
    errors = "—";
  }
  setHudText(hudElements.objective, objective);
  setHudText(hudElements.depth, String(game.currentLevel).padStart(2, "0"));
  setHudText(hudElements.ore, oreProgress);
  setHudText(hudElements.errors, errors);
  setHudText(hudElements.timer, timer);
  if (hudElements.errorsCard) hudElements.errorsCard.classList.toggle("is-warning", errorsWarning);
  if (hudElements.conditionCard) hudElements.conditionCard.hidden = !showCondition;
  setHudText(hudElements.conditionLabel, conditionLabel);
  setHudText(hudElements.condition, condition);
  if (hudElements.conditionCard) hudElements.conditionCard.classList.toggle("is-warning", conditionWarning);
  if (hudElements.machineCard) hudElements.machineCard.hidden = !showMachines;
  setHudText(hudElements.machines, machines);
  if (hudElements.machineCard) hudElements.machineCard.classList.toggle("is-warning", machineWarning);
}

function formatMachineHud(level) {
  const machineNames = ["A", "B", "C"];
  const status = level.machines.map((machine, index) => {
    const name = machine.name || machineNames[index];
    const condition = machine.malfunctioning
      ? "FAULT"
      : `${Math.round(machine.damage)}%`;
    return `${name}:${condition}`;
  }).join(" · ");
  if (level.repairMachineIndex === null) return status;

  const repairPercent = Math.floor(
    level.repairProgress / (game.currentLevel === 5
      ? LEVEL_FIVE_REPAIR_DURATION
      : LEVEL_FOUR_REPAIR_DURATION) * 100,
  );
  const repairing = level.machines[level.repairMachineIndex];
  const repairName = repairing.name || machineNames[level.repairMachineIndex];
  return `${status} · REPAIR ${repairName} ${repairPercent}%`;
}

function resetLevelOne() {
  game.levelOne.oreIndex = 0;
  game.levelOne.oreRun = createOreRun(LEVEL_ONE_ORES);
  startOreAnimation();
  game.levelOne.collected = 0;
  game.levelOne.mistakes = 0;
  resetRunStats(game.levelOne);
  game.centrifuge.selectedNode = 0;
  game.centrifuge.selectedDrum = null;
  game.centrifuge.activationCooldown = 0;
  clearCentrifugeActivation();
  game.centrifuge.feedbackTime = 0;
  game.centrifuge.feedbackText = "";
  game.centrifuge.feedbackKind = "";
  game.centrifuge.densityFeedback = null;
}

function resetLevelTwo() {
  const level = game.levelTwo;
  level.oreIndex = 0;
  level.oreRun = createOreRun(LEVEL_TWO_ORES);
  startOreAnimation();
  level.collected = 0;
  level.mistakes = 0;
  level.missed = 0;
  resetRunStats(level);
  level.conveyorDirection = 1;
  level.conveyorActivations = 0;
  level.conveyorReversalStartedAt = -Infinity;
  level.warningText = "";
  level.warningTime = 0;
  game.centrifuge.selectedNode = 0;
  game.centrifuge.selectedDrum = null;
  game.centrifuge.activationCooldown = 0;
  clearCentrifugeActivation();
  game.centrifuge.feedbackTime = 0;
  game.centrifuge.feedbackText = "";
  game.centrifuge.feedbackKind = "";
  game.centrifuge.densityFeedback = null;
}

function resetLevelThree() {
  game.levelThree.oreIndex = 0;
  game.levelThree.oreRun = createOreRun(LEVEL_THREE_ORES);
  startOreAnimation();
  game.levelThree.collected = 0;
  game.levelThree.mistakes = 0;
  game.levelThree.missed = 0;
  resetRunStats(game.levelThree);
  game.levelThree.oreTimeRemaining = LEVEL_THREE_ORE_TIME_LIMIT;
  game.levelThree.resinPressure = LEVEL_THREE_START_PRESSURE;
  game.levelThree.resinSpawnTimer = 1.8;
  game.levelThree.resinDrops = [];
  game.levelThree.resinParticles = [];
  game.levelThree.resinImpacts = [];
  game.levelThree.hitFlashTime = 0;
  game.levelThree.feedbackText = "";
  game.levelThree.feedbackTime = 0;
  game.centrifuge.selectedNode = 0;
  game.centrifuge.selectedDrum = null;
  game.centrifuge.activationCooldown = 0;
  clearCentrifugeActivation();
  game.centrifuge.feedbackTime = 0;
  game.centrifuge.feedbackText = "";
  game.centrifuge.feedbackKind = "";
  game.centrifuge.densityFeedback = null;
}

function resetLevelFour() {
  game.levelFour.oreIndex = 0;
  game.levelFour.oreRun = createOreRun(LEVEL_FOUR_ORES);
  startOreAnimation();
  game.levelFour.collected = 0;
  game.levelFour.mistakes = 0;
  game.levelFour.missed = 0;
  resetRunStats(game.levelFour);
  game.levelFour.oreTimeRemaining = LEVEL_FOUR_ORE_TIME_LIMIT;
  game.levelFour.selectedMachine = 0;
  game.levelFour.machines = ["A", "B", "C"].map((name) => ({
    name,
    damage: 0,
    malfunctioning: false,
  }));
  game.levelFour.breakdownTimer = 7 + Math.random() * 4;
  game.levelFour.repairMachineIndex = null;
  game.levelFour.repairProgress = 0;
  game.levelFour.sparks = [];
  game.levelFour.warningText = "";
  game.levelFour.warningTime = 0;
  game.centrifuge.selectedNode = 0;
  game.centrifuge.selectedDrum = null;
  game.centrifuge.activationCooldown = 0;
  clearCentrifugeActivation();
  game.centrifuge.feedbackTime = 0;
  game.centrifuge.feedbackText = "";
  game.centrifuge.feedbackKind = "";
  game.centrifuge.densityFeedback = null;
}

function getCurrentLevelOneOre() {
  return game.levelOne.oreRun[game.levelOne.oreIndex % game.levelOne.oreRun.length];
}

function getCurrentLevelTwoOre() {
  return game.levelTwo.oreRun[game.levelTwo.oreIndex % game.levelTwo.oreRun.length];
}

function getLevelTwoRequiredNode(ore) {
  return game.levelTwo.conveyorDirection < 0 ? 2 - ore.node : ore.node;
}

function recordLevelTwoError(kind) {
  if (kind === "missed") {
    game.levelTwo.missed += 1;
  } else {
    game.levelTwo.mistakes += 1;
  }
  if (game.levelTwo.mistakes + game.levelTwo.missed >= LEVEL_TWO_MAX_ERRORS) {
    game.failLevel();
  }
}

function advanceLevelTwoConveyor() {
  const level = game.levelTwo;
  level.conveyorActivations += 1;
  if (level.conveyorActivations % 3 !== 0) return;

  level.conveyorDirection *= -1;
  level.conveyorReversalStartedAt = game.elapsedTime;
  startOreAnimation();
  level.warningText = `CONVEYOR REVERSED · ${level.conveyorDirection > 0 ? "FORWARD" : "REVERSE"}`;
  level.warningTime = 1.5;
  playGameSound("conveyorReversal");
}

function updateLevelTwo(deltaTime) {
  const level = game.levelTwo;
  level.warningTime = Math.max(0, level.warningTime - deltaTime);
  if (level.warningTime === 0) level.warningText = "";
}

function getCurrentLevelFourOre() {
  return game.levelFour.oreRun[game.levelFour.oreIndex % game.levelFour.oreRun.length];
}

function recordLevelFourError(kind) {
  if (kind === "missed") {
    game.levelFour.missed += 1;
  } else {
    game.levelFour.mistakes += 1;
  }
  if (game.levelFour.mistakes + game.levelFour.missed >= LEVEL_FOUR_MAX_ERRORS) {
    game.failLevel();
  }
}

function addMachineSparks(machineIndex, count = 12) {
  const centerX = [425, 640, 855][machineIndex];
  const level = game.levelFour;
  for (let index = 0; index < count; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 25 + Math.random() * 95;
    level.sparks.push({
      x: centerX + (Math.random() - 0.5) * 70,
      y: 242 + (Math.random() - 0.5) * 12,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 20,
      life: 0.35 + Math.random() * 0.5,
    });
  }
}

function startMechanicalBreakdown() {
  const level = game.levelFour;
  const availableMachines = level.machines
    .map((machine, index) => ({ machine, index }))
    .filter(({ machine, index }) =>
      !machine.malfunctioning && level.repairMachineIndex !== index
    );
  if (availableMachines.length === 0) return false;

  const { machine, index } = availableMachines[
    Math.floor(Math.random() * availableMachines.length)
  ];
  machine.malfunctioning = true;
  machine.damage = Math.min(100, machine.damage + LEVEL_FOUR_FAULT_DAMAGE);
  level.warningText = `MACHINE ${machine.name} MALFUNCTION · SELECT IT AND PRESS R TO REPAIR`;
  level.warningTime = 3;
  addMachineSparks(index, 18);
  playUiSound(200);
  if (machine.damage >= 100) game.failLevel();
  return true;
}

function beginMachineRepair() {
  const level = game.levelFour;
  const machineIndex = level.selectedMachine;
  const machine = level.machines[machineIndex];
  if (level.repairMachineIndex !== null) {
    level.warningText = "REPAIR ALREADY IN PROGRESS";
    level.warningTime = 1.5;
    return;
  }
  if (!machine.malfunctioning && machine.damage === 0) {
    level.warningText = `MACHINE ${machine.name} IS ALREADY OPERATIONAL`;
    level.warningTime = 1.5;
    return;
  }

  level.repairMachineIndex = machineIndex;
  level.repairProgress = 0;
  level.warningText = `REPAIRING MACHINE ${machine.name}`;
  level.warningTime = 1.5;
  addMachineSparks(machineIndex, 8);
  playGameSound("repairStart");
}

function updateLevelFour(deltaTime) {
  const level = game.levelFour;
  level.oreTimeRemaining -= deltaTime;
  level.breakdownTimer -= deltaTime;
  level.warningTime = Math.max(0, level.warningTime - deltaTime);
  if (level.warningTime === 0) level.warningText = "";

  if (level.breakdownTimer <= 0) {
    startMechanicalBreakdown();
    level.breakdownTimer = 7 + Math.random() * 5;
  }
  if (game.state !== GAME_STATES.PLAYING) return;

  level.machines.forEach((machine, index) => {
    if (
      machine.malfunctioning
      && level.repairMachineIndex !== index
    ) {
      machine.damage = Math.min(
        100,
        machine.damage + LEVEL_FOUR_FAULT_DAMAGE_RATE * deltaTime,
      );
      if (machine.damage >= 100) {
        level.warningText = `MACHINE ${machine.name} DESTROYED`;
        game.failLevel();
      }
    }
  });
  if (game.state !== GAME_STATES.PLAYING) return;

  if (level.repairMachineIndex !== null) {
    level.repairProgress = Math.min(
      LEVEL_FOUR_REPAIR_DURATION,
      level.repairProgress + deltaTime,
    );
    if (level.repairProgress >= LEVEL_FOUR_REPAIR_DURATION) {
      const machineIndex = level.repairMachineIndex;
      const machine = level.machines[machineIndex];
      machine.damage = Math.max(0, machine.damage - LEVEL_FOUR_REPAIR_AMOUNT);
      machine.malfunctioning = false;
      addMachineSparks(machineIndex, 16);
      level.warningText = `MACHINE ${machine.name} REPAIRED`;
      level.warningTime = 2;
      level.repairMachineIndex = null;
      level.repairProgress = 0;
      playGameSound("repairComplete");
    }
  }

  level.sparks = level.sparks.filter((spark) => {
    spark.x += spark.vx * deltaTime;
    spark.y += spark.vy * deltaTime;
    spark.vy += 150 * deltaTime;
    spark.life -= deltaTime;
    return spark.life > 0;
  });

  if (level.oreTimeRemaining <= 0) {
    recordLevelFourError("missed");
    if (game.state === GAME_STATES.PLAYING) {
      level.oreIndex += 1;
      startOreAnimation();
      level.oreTimeRemaining = LEVEL_FOUR_ORE_TIME_LIMIT;
      level.warningText = "ORE MISSED · A NEW ORE IS INCOMING";
      level.warningTime = 1.6;
    }
  }
}

function resetLevelFive() {
  const level = game.levelFive;
  level.oreIndex = 0;
  level.oreRun = createOreRun(LEVEL_FIVE_ORES);
  startOreAnimation();
  level.collected = 0;
  level.mistakes = 0;
  level.missed = 0;
  resetRunStats(level);
  level.oreTimeRemaining = LEVEL_FIVE_ORE_TIME_LIMIT;
  level.coreStability = 100;
  level.resinPressure = LEVEL_FIVE_START_PRESSURE;
  level.resinSpawnTimer = 1.8;
  level.resinDrops = [];
  level.resinParticles = [];
  level.resinImpacts = [];
  level.hitFlashTime = 0;
  level.stageTwoActivations = 0;
  level.conveyorDirection = 1;
  level.conveyorReversalStartedAt = -Infinity;
  level.selectedMachine = 0;
  level.machines = ["A", "B", "C"].map((name) => ({
    name,
    damage: 0,
    malfunctioning: false,
  }));
  level.breakdownTimer = 7 + Math.random() * 4;
  level.repairMachineIndex = null;
  level.repairProgress = 0;
  level.sparks = [];
  level.coreParticles = Array.from({ length: 44 }, () => ({
    angle: Math.random() * Math.PI * 2,
    radius: 56 + Math.random() * 72,
    speed: 0.15 + Math.random() * 0.5,
    size: 1 + Math.random() * 3,
    alpha: 0.25 + Math.random() * 0.65,
  }));
  level.extractionTime = 0;
  level.warningText = "";
  level.warningTime = 0;
  game.centrifuge.selectedNode = 0;
  game.centrifuge.selectedDrum = null;
  game.centrifuge.activationCooldown = 0;
  clearCentrifugeActivation();
  game.centrifuge.feedbackTime = 0;
  game.centrifuge.feedbackText = "";
  game.centrifuge.feedbackKind = "";
  game.centrifuge.densityFeedback = null;
}

function getLevelFiveStage() {
  return Math.min(3, Math.floor(game.levelFive.collected / LEVEL_FIVE_STAGE_SIZE) + 1);
}

function getCurrentLevelFiveOre() {
  return game.levelFive.oreRun[game.levelFive.oreIndex % game.levelFive.oreRun.length];
}

function getLevelFiveRequiredNode(ore, stage = getLevelFiveStage()) {
  if (stage === 2 && game.levelFive.conveyorDirection < 0) {
    return 2 - ore.node;
  }
  return ore.node;
}

function startLevelFiveStageThree() {
  const level = game.levelFive;
  level.resinSpawnTimer = 1.2;
  level.breakdownTimer = 5 + Math.random() * 3;
  level.warningText = "STAGE 3 · RESIN HAZARDS AND MACHINE FAULTS ACTIVE";
  level.warningTime = 2.5;
}

function advanceLevelFiveConveyor(stage) {
  if (stage !== 2) return;
  const level = game.levelFive;
  level.stageTwoActivations += 1;
  if (level.stageTwoActivations % 3 === 0) {
    level.conveyorDirection *= -1;
    level.conveyorReversalStartedAt = game.elapsedTime;
    startOreAnimation();
    level.warningText = `CONVEYOR REVERSED · ${level.conveyorDirection > 0 ? "FORWARD" : "REVERSE"}`;
    level.warningTime = 1.5;
    playGameSound("conveyorReversal");
  }
}

function saveFinalCompletion(score) {
  const highScore = Math.max(game.finalRecord.highScore, score);
  game.finalRecord = {
    completed: true,
    highScore,
  };
  try {
    window.localStorage.setItem(FINAL_COMPLETED_STORAGE_KEY, "true");
    window.localStorage.setItem(FINAL_SCORE_STORAGE_KEY, String(highScore));
  } catch (error) {
    console.error("Unable to save Amber Cavern final completion.", error);
  }
}

function completeLevelFive() {
  const level = game.levelFive;
  level.extractionTime = 0;
  level.sparks = [];
  level.sparks.push(...Array.from({ length: 72 }, () => ({
    x: 640 + (Math.random() - 0.5) * 20,
    y: 355 + (Math.random() - 0.5) * 20,
    vx: (Math.random() - 0.5) * 360,
    vy: (Math.random() - 0.5) * 360,
    life: 1.4 + Math.random() * 2,
  })));
  if (game.completeLevel()) saveFinalCompletion(level.finalScore);
}

function advanceLevelFiveOre() {
  game.levelFive.oreIndex += 1;
  game.levelFive.oreTimeRemaining = LEVEL_FIVE_ORE_TIME_LIMIT;
  startOreAnimation();
}

function recordLevelFiveMistake(kind) {
  const level = game.levelFive;
  if (kind === "missed") {
    level.missed += 1;
    level.coreStability = Math.max(0, level.coreStability - LEVEL_FIVE_MISSED_STABILITY_LOSS);
  } else {
    level.mistakes += 1;
    level.coreStability = Math.max(0, level.coreStability - LEVEL_FIVE_WRONG_STABILITY_LOSS);
  }
  if (level.coreStability <= 0) {
    level.warningText = "AMBER CORE STABILITY CRITICAL";
    game.failLevel();
  }
}

function addLevelFiveSparks(machineIndex, count = 14) {
  const centerX = [425, 640, 855][machineIndex];
  const level = game.levelFive;
  for (let index = 0; index < count; index += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 25 + Math.random() * 100;
    level.sparks.push({
      x: centerX + (Math.random() - 0.5) * 65,
      y: 246 + (Math.random() - 0.5) * 10,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 20,
      life: 0.35 + Math.random() * 0.55,
    });
  }
}

function startLevelFiveBreakdown() {
  const level = game.levelFive;
  const candidates = level.machines
    .map((machine, index) => ({ machine, index }))
    .filter(({ machine, index }) =>
      !machine.malfunctioning && level.repairMachineIndex !== index
    );
  if (candidates.length === 0) return false;

  const { machine, index } = candidates[Math.floor(Math.random() * candidates.length)];
  machine.malfunctioning = true;
  machine.damage = Math.min(100, machine.damage + LEVEL_FIVE_FAULT_DAMAGE);
  level.warningText = `MACHINE ${machine.name} MALFUNCTION · SELECT IT AND PRESS R`;
  level.warningTime = 3;
  addLevelFiveSparks(index, 20);
  playUiSound(190);
  if (machine.damage >= 100) game.failLevel();
  return true;
}

function beginLevelFiveRepair() {
  const level = game.levelFive;
  const machineIndex = level.selectedMachine;
  const machine = level.machines[machineIndex];
  if (level.repairMachineIndex !== null) {
    level.warningText = "REPAIR ALREADY IN PROGRESS";
    level.warningTime = 1.5;
    return;
  }
  if (!machine.malfunctioning && machine.damage === 0) {
    level.warningText = `MACHINE ${machine.name} IS OPERATIONAL`;
    level.warningTime = 1.5;
    return;
  }
  level.repairMachineIndex = machineIndex;
  level.repairProgress = 0;
  level.warningText = `REPAIRING MACHINE ${machine.name}`;
  level.warningTime = 1.5;
  addLevelFiveSparks(machineIndex, 8);
  playGameSound("repairStart");
}

function emitResinTrail(level, drop, deltaTime) {
  if (game.reducedMotion) return;

  drop.trailTimer -= deltaTime;
  if (drop.trailTimer > 0) return;

  const phase = drop.sway;
  drop.trailTimer = 0.065;
  level.resinParticles.push({
    x: drop.x + Math.sin(phase * 1.7) * drop.radius * 0.25,
    y: drop.y - drop.radius * 0.55,
    vx: Math.sin(phase * 2.1) * 12,
    vy: -18 - Math.cos(phase * 1.3) * 8,
    life: 0.28 + (Math.sin(phase) + 1) * 0.05,
    size: 1.2 + (Math.cos(phase * 1.4) + 1) * 0.55,
    kind: "trail",
  });
}

function addResinImpactEffect(level, x, y) {
  level.resinImpacts.push({ x, y, age: 0, duration: 0.5 });
}

function updateResinImpactEffects(level, deltaTime) {
  level.resinImpacts = level.resinImpacts.filter((impact) => {
    impact.age += deltaTime;
    return impact.age < impact.duration;
  });
}

function impactLevelFiveResin(x, y) {
  const level = game.levelFive;
  level.resinPressure = Math.min(
    LEVEL_FIVE_CRITICAL_PRESSURE,
    level.resinPressure + LEVEL_FIVE_RESIN_HIT_PRESSURE,
  );
  level.coreStability = Math.max(
    0,
    level.coreStability - LEVEL_FIVE_RESIN_STABILITY_LOSS,
  );
  level.hitFlashTime = 0.45;
  level.warningText = `RESIN IMPACT · CORE ${level.coreStability}% · PRESSURE ${level.resinPressure}%`;
  level.warningTime = 2;
  level.resinParticles.push(...Array.from({ length: 16 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 35 + Math.random() * 125;
    return {
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 35,
      life: 0.7 + Math.random() * 0.45,
      size: 2 + Math.random() * 4,
      kind: "impact",
    };
  }));
  addResinImpactEffect(level, x, y);
  playGameSound("resinImpact");
  if (level.coreStability <= 0 || level.resinPressure >= LEVEL_FIVE_CRITICAL_PRESSURE) {
    level.warningText = level.coreStability <= 0
      ? "AMBER CORE STABILITY LOST"
      : "RESIN PRESSURE CRITICAL";
    game.failLevel();
  } else if (level.coreStability <= LEVEL_FIVE_DANGER_STABILITY) {
    level.warningText = `CORE UNSTABLE · ${level.coreStability}% STABILITY`;
  }
}

function updateLevelFive(deltaTime) {
  const level = game.levelFive;
  const stage = getLevelFiveStage();
  level.oreTimeRemaining -= deltaTime;
  level.warningTime = Math.max(0, level.warningTime - deltaTime);
  if (level.warningTime === 0) level.warningText = "";
  level.hitFlashTime = Math.max(0, level.hitFlashTime - deltaTime);

  if (stage === 3) {
    level.resinSpawnTimer -= deltaTime;
    if (level.resinSpawnTimer <= 0) {
      level.resinDrops.push({
        x: 340 + Math.random() * 600,
        y: 255,
        radius: 9 + Math.random() * 5,
        speed: 105 + Math.random() * 55,
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 1.2 + Math.random() * 1.4,
        trailTimer: 0.04,
      });
      level.resinSpawnTimer = 1.5 + Math.random() * 1.5;
    }

    level.resinDrops = level.resinDrops.filter((drop) => {
      if (game.state !== GAME_STATES.PLAYING) return false;
      drop.y += drop.speed * deltaTime;
      drop.sway += drop.swaySpeed * deltaTime;
      drop.x += Math.sin(drop.sway) * 22 * deltaTime;
      emitResinTrail(level, drop, deltaTime);
      const nodeX = [400, 880, 640][game.centrifuge.selectedNode];
      const nodeY = [350, 350, 440][game.centrifuge.selectedNode];
      const dx = drop.x - nodeX;
      const dy = drop.y - nodeY;
      const radius = 48 + drop.radius;
      if (dx * dx + dy * dy <= radius * radius) {
        impactLevelFiveResin(drop.x, drop.y);
        return false;
      }
      return drop.y < LOGICAL_HEIGHT + drop.radius;
    });
    if (game.state !== GAME_STATES.PLAYING) return;

    level.resinParticles = level.resinParticles.filter((particle) => {
      particle.x += particle.vx * deltaTime;
      particle.y += particle.vy * deltaTime;
      particle.vy += 180 * deltaTime;
      particle.life -= deltaTime;
      return particle.life > 0;
    });
    updateResinImpactEffects(level, deltaTime);

    level.breakdownTimer -= deltaTime;
    if (level.breakdownTimer <= 0) {
      startLevelFiveBreakdown();
      level.breakdownTimer = 7 + Math.random() * 5;
    }
    if (game.state !== GAME_STATES.PLAYING) return;

    level.machines.forEach((machine, index) => {
      if (machine.malfunctioning && level.repairMachineIndex !== index) {
        machine.damage = Math.min(
          100,
          machine.damage + LEVEL_FIVE_FAULT_DAMAGE_RATE * deltaTime,
        );
        if (machine.damage >= 100) {
          level.warningText = `MACHINE ${machine.name} DESTROYED`;
          game.failLevel();
        }
      }
    });
    if (game.state !== GAME_STATES.PLAYING) return;

    if (level.repairMachineIndex !== null) {
      level.repairProgress = Math.min(
        LEVEL_FIVE_REPAIR_DURATION,
        level.repairProgress + deltaTime,
      );
      if (level.repairProgress >= LEVEL_FIVE_REPAIR_DURATION) {
        const machineIndex = level.repairMachineIndex;
        const machine = level.machines[machineIndex];
        machine.damage = Math.max(0, machine.damage - LEVEL_FIVE_REPAIR_AMOUNT);
        machine.malfunctioning = false;
        addLevelFiveSparks(machineIndex, 16);
        level.warningText = `MACHINE ${machine.name} REPAIRED`;
        level.warningTime = 2;
        level.repairMachineIndex = null;
        level.repairProgress = 0;
        playGameSound("repairComplete");
      }
    }
  }

  level.sparks = level.sparks.filter((spark) => {
    spark.x += spark.vx * deltaTime;
    spark.y += spark.vy * deltaTime;
    spark.vy += 150 * deltaTime;
    spark.life -= deltaTime;
    return spark.life > 0;
  });

  if (level.oreTimeRemaining <= 0) {
    recordLevelFiveMistake("missed");
    if (game.state === GAME_STATES.PLAYING) {
      advanceLevelFiveOre();
      level.warningText = "ORE MISSED · CORE STABILITY REDUCED";
      level.warningTime = 1.5;
    }
  }
}

function advanceLevelThreeOre() {
  game.levelThree.oreIndex += 1;
  game.levelThree.oreTimeRemaining = LEVEL_THREE_ORE_TIME_LIMIT;
  startOreAnimation();
}

function getCurrentLevelThreeOre() {
  return game.levelThree.oreRun[game.levelThree.oreIndex % game.levelThree.oreRun.length];
}

function getCurrentOreForDensityFeedback() {
  if (game.currentLevel === 1) return getCurrentLevelOneOre();
  if (game.currentLevel === 2) return getCurrentLevelTwoOre();
  if (game.currentLevel === 3) return getCurrentLevelThreeOre();
  if (game.currentLevel === 4) return getCurrentLevelFourOre();
  if (game.currentLevel === 5) return getCurrentLevelFiveOre();
  return null;
}

function setDensityFeedback(ore, selectedDensity, actionCorrect) {
  game.centrifuge.densityFeedback = {
    selectedDensity,
    requiredDensity: ore.density,
    matches: selectedDensity === ore.density,
    actionCorrect,
  };
}

function recordLevelThreeError(kind) {
  if (kind === "missed") {
    game.levelThree.missed += 1;
  } else {
    game.levelThree.mistakes += 1;
  }

  const totalErrors = game.levelThree.mistakes + game.levelThree.missed;
  if (totalErrors >= LEVEL_THREE_MAX_ERRORS) {
    game.failLevel();
  }
}

function createResinImpact(x, y) {
  const level = game.levelThree;
  level.resinPressure = Math.min(
    LEVEL_THREE_CRITICAL_PRESSURE,
    level.resinPressure + LEVEL_THREE_RESIN_HIT_PRESSURE,
  );
  level.hitFlashTime = 0.45;
  level.feedbackTime = 1.6;
  level.feedbackText = `RESIN HIT · PRESSURE ${level.resinPressure}%`;
  level.resinParticles.push(...Array.from({ length: 14 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 35 + Math.random() * 115;
    return {
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 35,
      life: 0.7 + Math.random() * 0.45,
      size: 2 + Math.random() * 4,
      kind: "impact",
    };
  }));
  addResinImpactEffect(level, x, y);
  playGameSound("resinImpact");

  if (level.resinPressure >= LEVEL_THREE_CRITICAL_PRESSURE) {
    level.feedbackText = "RESIN PRESSURE CRITICAL";
    game.failLevel();
  } else if (level.resinPressure >= LEVEL_THREE_DANGER_PRESSURE) {
    level.feedbackText = `DANGER · RESIN PRESSURE ${level.resinPressure}%`;
  }
}

function updateLevelThreeHazards(deltaTime) {
  const level = game.levelThree;
  level.resinSpawnTimer -= deltaTime;
  if (level.resinSpawnTimer <= 0) {
    level.resinDrops.push({
      x: 340 + Math.random() * 600,
      y: 190,
      radius: 9 + Math.random() * 5,
      speed: 105 + Math.random() * 55,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 1.2 + Math.random() * 1.4,
      trailTimer: 0.04,
    });
    level.resinSpawnTimer = 1.6 + Math.random() * 1.5;
  }

  const nodeX = [410, 640, 870][game.centrifuge.selectedNode];
  const nodeY = 300;
  level.resinDrops = level.resinDrops.filter((drop) => {
    if (game.state !== GAME_STATES.PLAYING) return false;
    drop.y += drop.speed * deltaTime;
    drop.sway += drop.swaySpeed * deltaTime;
    drop.x += Math.sin(drop.sway) * 22 * deltaTime;
    emitResinTrail(level, drop, deltaTime);
    const dx = drop.x - nodeX;
    const dy = drop.y - nodeY;
    const collisionRadius = 48 + drop.radius;
    if (dx * dx + dy * dy <= collisionRadius * collisionRadius) {
      createResinImpact(drop.x, drop.y);
      return false;
    }
    return drop.y < LOGICAL_HEIGHT + drop.radius;
  });

  level.resinParticles = level.resinParticles.filter((particle) => {
    particle.x += particle.vx * deltaTime;
    particle.y += particle.vy * deltaTime;
    particle.vy += 180 * deltaTime;
    particle.life -= deltaTime;
    return particle.life > 0;
  });
  updateResinImpactEffects(level, deltaTime);
  level.hitFlashTime = Math.max(0, level.hitFlashTime - deltaTime);
  level.feedbackTime = Math.max(0, level.feedbackTime - deltaTime);
  if (level.feedbackTime === 0) level.feedbackText = "";
}

function drawLevelThreeHazards() {
  drawResinEffects(game.levelThree);
}

function drawOreSpawn(ore) {
  const visual = ORE_DENSITY_VISUALS[ore.density];
  if (!visual) return;

  const target = getOreSpawnTarget(ore);
  const elapsed = Math.max(0, game.elapsedTime - game.oreAnimationStartedAt);
  const progress = Math.min(1, elapsed / 1.2);
  const easedProgress = 1 - (1 - progress) ** 3;
  const travelArc = Math.sin(progress * Math.PI) * 42;
  const bob = progress === 1 && !game.reducedMotion
    ? Math.sin(game.elapsedTime * 2.8) * 4
    : 0;
  const rotation = game.reducedMotion ? 0 : game.elapsedTime * 0.18;
  const radius = visual.radius * (0.65 + easedProgress * 0.35);
  const x = ore.spawnX + (target.x - ore.spawnX) * easedProgress;
  const y = ore.spawnY + (target.y - ore.spawnY) * easedProgress - travelArc + bob;

  if (progress < 1) {
    for (let index = 1; index <= 3; index += 1) {
      const trailProgress = Math.max(0, progress - index * 0.055);
      const trailEase = 1 - (1 - trailProgress) ** 3;
      const trailX = ore.spawnX + (target.x - ore.spawnX) * trailEase;
      const trailY = ore.spawnY
        + (target.y - ore.spawnY) * trailEase
        - Math.sin(trailProgress * Math.PI) * 42;
      context.save();
      context.globalAlpha = (1 - progress) * (0.2 - index * 0.04);
      context.fillStyle = visual.color;
      context.beginPath();
      context.arc(trailX, trailY, visual.radius * (0.62 - index * 0.1), 0, Math.PI * 2);
      context.fill();
      context.restore();
    }
  }

  context.save();
  context.globalAlpha = 0.35 + easedProgress * 0.65;
  const glow = context.createRadialGradient(x, y, 1, x, y, radius * 2.6);
  glow.addColorStop(0, `${visual.color}bb`);
  glow.addColorStop(1, `${visual.color}00`);
  context.fillStyle = glow;
  context.beginPath();
  context.arc(x, y, radius * 2.6, 0, Math.PI * 2);
  context.fill();

  context.translate(x, y);
  context.rotate(rotation);
  context.shadowColor = visual.color;
  context.shadowBlur = 12;
  context.fillStyle = visual.color;
  context.beginPath();
  for (let index = 0; index < 7; index += 1) {
    const angle = -Math.PI / 2 + index * Math.PI * 2 / 7;
    const pointRadius = radius * (index % 2 === 0 ? 1 : 0.72);
    const pointX = Math.cos(angle) * pointRadius;
    const pointY = Math.sin(angle) * pointRadius;
    if (index === 0) context.moveTo(pointX, pointY);
    else context.lineTo(pointX, pointY);
  }
  context.closePath();
  context.fill();
  context.shadowBlur = 0;
  context.fillStyle = "rgba(255, 242, 198, 0.78)";
  context.beginPath();
  context.ellipse(-radius * 0.2, -radius * 0.2, radius * 0.22, radius * 0.48, -0.5, 0, Math.PI * 2);
  context.fill();
  context.restore();

  drawText(`${ore.density.toUpperCase()} ORE`, x, y + radius + 16, 8, visual.color, 600);
}

function getOreSpawnTarget(ore) {
  const node = game.currentLevel === 5
    ? getLevelFiveRequiredNode(ore)
    : game.currentLevel === 2
      ? getLevelTwoRequiredNode(ore)
      : ore.node;
  const nodeX = game.currentLevel === 5
    ? [400, 880, 640][node]
    : [410, 640, 870][node];
  const nodeY = game.currentLevel === 5
    ? [350, 350, 440][node]
    : game.currentLevel === 2 ? 350 : game.currentLevel === 4 ? 330 : 300;
  return { x: nodeX, y: nodeY - 42 };
}

function drawResinEffects(level) {
  level.resinImpacts.forEach((impact) => {
    const progress = game.reducedMotion ? 0.55 : impact.age / impact.duration;
    const easedProgress = 1 - (1 - progress) ** 2;
    const alpha = game.reducedMotion ? 0.7 : 1 - progress;
    context.save();
    context.globalCompositeOperation = "lighter";
    context.globalAlpha = alpha;
    context.strokeStyle = "#ffd27d";
    context.lineWidth = 3 * alpha;
    context.beginPath();
    context.ellipse(
      impact.x,
      impact.y,
      10 + easedProgress * 38,
      5 + easedProgress * 18,
      0,
      0,
      Math.PI * 2,
    );
    context.stroke();
    context.strokeStyle = "#fff0bc";
    context.lineWidth = 1.5 * alpha;
    context.beginPath();
    context.arc(impact.x, impact.y, 5 + easedProgress * 22, 0, Math.PI * 2);
    context.stroke();
    context.restore();
  });

  level.resinDrops.forEach((drop) => {
    context.save();
    const glow = context.createRadialGradient(
      drop.x,
      drop.y,
      1,
      drop.x,
      drop.y,
      drop.radius * 2.4,
    );
    glow.addColorStop(0, "rgba(255, 202, 103, 0.88)");
    glow.addColorStop(0.5, "rgba(212, 125, 44, 0.48)");
    glow.addColorStop(1, "rgba(168, 83, 27, 0)");
    context.fillStyle = glow;
    context.beginPath();
    context.arc(drop.x, drop.y, drop.radius * 2.4, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#d98737";
    context.beginPath();
    context.ellipse(drop.x, drop.y, drop.radius * 0.72, drop.radius, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = "rgba(255, 225, 160, 0.85)";
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(drop.x - drop.radius * 0.25, drop.y - drop.radius * 0.45);
    context.lineTo(drop.x + drop.radius * 0.15, drop.y + drop.radius * 0.35);
    context.stroke();
    context.restore();
  });

  level.resinParticles.forEach((particle) => {
    context.save();
    context.globalAlpha = Math.min(1, particle.life * 1.5);
    context.fillStyle = particle.kind === "trail" ? "#fff0b8" : "#ffc66b";
    context.shadowColor = particle.kind === "trail" ? "#ffd46f" : "#ff9d3d";
    context.shadowBlur = particle.kind === "trail" ? 9 : 14;
    context.beginPath();
    context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
    context.fill();
    context.restore();
  });
}

function getMachineDamageColor(machine, repairing) {
  if (repairing) return "#f5c66f";
  if (machine.malfunctioning || machine.damage >= 70) return "#ff7057";
  if (machine.damage > 0) return "#dfa24f";
  return "#c58a42";
}

function drawMachineDamageEffects(machine, x, y, width, height, machineIndex, repairing) {
  if (machine.damage <= 0 && !machine.malfunctioning) return;

  const color = getMachineDamageColor(machine, repairing);
  const severity = machine.malfunctioning ? 1 : machine.damage / 100;
  const pulse = game.reducedMotion
    ? 0.5
    : 0.5 + Math.sin(game.elapsedTime * (machine.malfunctioning ? 12 : 7) + machineIndex) * 0.2;

  context.save();
  if (machine.malfunctioning || machine.damage >= 70) {
    context.globalAlpha = machine.malfunctioning ? 0.07 + pulse * 0.11 : 0.035 + pulse * 0.07;
    roundRectPath(x + 2, y + 2, width - 4, height - 4, 6);
    context.fillStyle = color;
    context.fill();
  }

  context.globalAlpha = machine.malfunctioning || machine.damage >= 70 ? 0.65 + pulse * 0.35 : 0.7;
  context.strokeStyle = color;
  context.lineWidth = machine.malfunctioning ? 2.5 : 2;
  context.shadowColor = color;
  context.shadowBlur = machine.malfunctioning ? 12 : 5 + severity * 5;
  roundRectPath(x + 1, y + 1, width - 2, height - 2, 7);
  context.stroke();

  if (machine.malfunctioning || machine.damage >= 35) {
    context.globalCompositeOperation = "lighter";
    context.globalAlpha = 0.55 + pulse * 0.4;
    context.strokeStyle = machine.malfunctioning ? "#ff9a65" : "#ffd27a";
    context.lineWidth = 1.5;
    context.shadowColor = color;
    context.shadowBlur = 9;
    const anchors = [
      [x + 9, y + 9],
      [x + width - 9, y + height - 9],
      [x + 9, y + height - 9],
    ];
    anchors.forEach(([sparkX, sparkY], index) => {
      const phase = game.reducedMotion
        ? machineIndex + index * 2
        : game.elapsedTime * (machine.malfunctioning ? 11 : 6) + machineIndex + index * 2;
      const length = 3 + severity * 5;
      context.beginPath();
      context.moveTo(sparkX - Math.cos(phase) * length, sparkY - Math.sin(phase) * length);
      context.lineTo(sparkX + Math.cos(phase) * length, sparkY + Math.sin(phase) * length);
      context.moveTo(sparkX - Math.sin(phase) * length * 0.6, sparkY + Math.cos(phase) * length * 0.6);
      context.lineTo(sparkX + Math.sin(phase) * length * 0.6, sparkY - Math.cos(phase) * length * 0.6);
      context.stroke();
    });
  }
  context.restore();
}

function drawMachineRepairFeedback(level, repairDuration, centerY) {
  const isRepairing = level.repairMachineIndex !== null;
  const isRepairComplete = !isRepairing
    && level.warningTime > 0
    && level.warningText.indexOf(" REPAIRED") !== -1;
  if (!isRepairing && !isRepairComplete) return false;

  const color = isRepairing ? "#f5c66f" : "#b8df8b";
  const pulse = game.reducedMotion
    ? 0.8
    : 0.7 + Math.sin(game.elapsedTime * 8) * 0.1;
  context.save();
  roundRectPath(430, centerY - 15, 420, 32, 7);
  context.fillStyle = isRepairing
    ? "rgba(68, 47, 24, 0.94)"
    : `rgba(49, 67, 35, ${pulse})`;
  context.fill();
  context.strokeStyle = color;
  context.lineWidth = 1.5;
  context.shadowColor = color;
  context.shadowBlur = 10;
  context.stroke();
  context.shadowBlur = 0;

  if (isRepairing) {
    const machine = level.machines[level.repairMachineIndex];
    const progress = Math.max(0, Math.min(1, level.repairProgress / repairDuration));
    const percent = Math.floor(progress * 100);
    drawText(
      `REPAIRING MACHINE ${machine.name} · ${percent}%`,
      640,
      centerY - 3,
      11,
      color,
      700,
    );
    roundRectPath(480, centerY + 6, 320, 5, 3);
    context.fillStyle = "rgba(9, 8, 7, 0.9)";
    context.fill();
    roundRectPath(482, centerY + 7, 316 * progress, 3, 2);
    context.fillStyle = color;
    context.shadowColor = color;
    context.shadowBlur = 7;
    context.fill();
  } else {
    const machineName = level.warningText.replace(" REPAIRED", "");
    drawText(`REPAIR COMPLETE · ${machineName}`, 640, centerY + 1, 11, color, 700);
  }
  context.restore();
  return true;
}

function drawLevelFourMachines() {
  const level = game.levelFour;
  const cards = [
    { x: 335, machineIndex: 0 },
    { x: 550, machineIndex: 1 },
    { x: 765, machineIndex: 2 },
  ];
  game.centrifuge.machineBounds = cards.map(({ x, machineIndex }) => ({
    x,
    y: 205,
    width: 180,
    height: 48,
    machineIndex,
  }));

  cards.forEach(({ x, machineIndex }) => {
    const machine = level.machines[machineIndex];
    const selected = level.selectedMachine === machineIndex;
    const repairing = level.repairMachineIndex === machineIndex;
    const repairPercent = Math.floor(
      level.repairProgress / LEVEL_FOUR_REPAIR_DURATION * 100,
    );
    const status = repairing
      ? `REPAIRING ${repairPercent}%`
      : machine.malfunctioning
        ? "MALFUNCTION"
        : machine.damage >= 70
          ? "CRITICAL DAMAGE"
          : machine.damage > 0
            ? "DAMAGED"
            : "ONLINE";
    const damageColor = getMachineDamageColor(machine, repairing);
    const statusColor = machine.damage > 0 || machine.malfunctioning
      ? damageColor
      : "#a8bd79";
    const barWidth = 136;

    context.save();
    roundRectPath(x, 205, 180, 48, 7);
    context.fillStyle = selected ? "rgba(91, 61, 31, 0.96)" : "rgba(31, 25, 19, 0.94)";
    context.fill();
    drawMachineDamageEffects(machine, x, 205, 180, 48, machineIndex, repairing);
    context.strokeStyle = machine.malfunctioning || machine.damage >= 70
      ? damageColor
      : selected
        ? "#f3bd68"
        : "rgba(209, 157, 85, 0.42)";
    context.lineWidth = selected || machine.malfunctioning || machine.damage >= 70 ? 2 : 1;
    context.stroke();
    drawText(
      `MACHINE ${machine.name}  ·  ${status}`,
      x + 90,
      216,
      9,
      statusColor,
      700,
    );
    drawText(
      `${Math.round(machine.damage)}% DAMAGE`,
      x + 90,
      229,
      8,
      machine.damage > 0 ? damageColor : "#cbb08b",
      500,
    );
    roundRectPath(x + 22, 237, barWidth, 7, 3);
    context.fillStyle = "rgba(9, 8, 7, 0.9)";
    context.fill();
    roundRectPath(x + 23, 238, (barWidth - 2) * machine.damage / 100, 5, 2);
    context.fillStyle = damageColor;
    context.shadowColor = damageColor;
    context.shadowBlur = machine.damage > 0 ? 5 : 0;
    context.fill();
    context.shadowBlur = 0;
    if (repairing) {
      const progress = level.repairProgress / LEVEL_FOUR_REPAIR_DURATION;
      roundRectPath(x + 22, 246, barWidth, 6, 3);
      context.fillStyle = "rgba(9, 8, 7, 0.92)";
      context.fill();
      roundRectPath(x + 23, 247, (barWidth - 2) * progress, 4, 2);
      context.fillStyle = "#f5c66f";
      context.shadowColor = "#f5c66f";
      context.shadowBlur = 8;
      context.fill();
      context.shadowBlur = 0;
    }
    context.restore();
  });

  level.sparks.forEach((spark) => {
    context.save();
    context.globalAlpha = Math.min(1, spark.life * 2);
    context.strokeStyle = "#fff0b8";
    context.lineWidth = 2.5;
    context.shadowColor = "#ff9e43";
    context.shadowBlur = 12;
    context.beginPath();
    context.moveTo(spark.x - 3, spark.y + 3);
    context.lineTo(spark.x + 3, spark.y - 3);
    context.moveTo(spark.x - 2, spark.y - 3);
    context.lineTo(spark.x + 2, spark.y + 3);
    context.stroke();
    context.restore();
  });
}

function drawLevelFiveMachines() {
  const level = game.levelFive;
  const cards = [
    { x: 335, machineIndex: 0 },
    { x: 550, machineIndex: 1 },
    { x: 765, machineIndex: 2 },
  ];
  game.centrifuge.machineBounds = cards.map(({ x, machineIndex }) => ({
    x,
    y: 214,
    width: 180,
    height: 48,
    machineIndex,
  }));

  cards.forEach(({ x, machineIndex }) => {
    const machine = level.machines[machineIndex];
    const selected = level.selectedMachine === machineIndex;
    const repairing = level.repairMachineIndex === machineIndex;
    const repairPercent = Math.floor(
      level.repairProgress / LEVEL_FIVE_REPAIR_DURATION * 100,
    );
    const status = repairing
      ? `REPAIRING ${repairPercent}%`
      : machine.malfunctioning
        ? "MALFUNCTION"
        : machine.damage >= 70
          ? "CRITICAL DAMAGE"
          : machine.damage > 0
            ? "DAMAGED"
            : "ONLINE";
    const damageColor = getMachineDamageColor(machine, repairing);
    const statusColor = machine.damage > 0 || machine.malfunctioning
      ? damageColor
      : "#a8bd79";

    context.save();
    roundRectPath(x, 214, 180, 48, 7);
    context.fillStyle = selected ? "rgba(91, 61, 31, 0.96)" : "rgba(31, 25, 19, 0.94)";
    context.fill();
    drawMachineDamageEffects(machine, x, 214, 180, 48, machineIndex, repairing);
    context.strokeStyle = machine.malfunctioning || machine.damage >= 70
      ? damageColor
      : selected
        ? "#f3bd68"
        : "rgba(209, 157, 85, 0.42)";
    context.lineWidth = selected || machine.malfunctioning || machine.damage >= 70 ? 2 : 1;
    context.stroke();
    drawText(`MACHINE ${machine.name} · ${status}`, x + 90, 225, 9, statusColor, 700);
    drawText(
      `${Math.round(machine.damage)}% DAMAGE`,
      x + 90,
      238,
      8,
      machine.damage > 0 ? damageColor : "#cbb08b",
      500,
    );
    roundRectPath(x + 22, 246, 136, 7, 3);
    context.fillStyle = "rgba(9, 8, 7, 0.9)";
    context.fill();
    roundRectPath(x + 23, 247, 134 * machine.damage / 100, 5, 2);
    context.fillStyle = damageColor;
    context.shadowColor = damageColor;
    context.shadowBlur = machine.damage > 0 ? 5 : 0;
    context.fill();
    context.shadowBlur = 0;
    if (repairing) {
      const progress = level.repairProgress / LEVEL_FIVE_REPAIR_DURATION;
      roundRectPath(x + 22, 255, 136, 6, 3);
      context.fillStyle = "rgba(9, 8, 7, 0.92)";
      context.fill();
      roundRectPath(x + 23, 256, 134 * progress, 4, 2);
      context.fillStyle = "#f5c66f";
      context.shadowColor = "#f5c66f";
      context.shadowBlur = 8;
      context.fill();
      context.shadowBlur = 0;
    }
    context.restore();
  });

  level.sparks.forEach((spark) => {
    context.save();
    context.globalAlpha = Math.min(1, spark.life * 2);
    context.strokeStyle = "#fff0b8";
    context.lineWidth = 2.5;
    context.shadowColor = "#ff9e43";
    context.shadowBlur = 12;
    context.beginPath();
    context.moveTo(spark.x - 3, spark.y + 3);
    context.lineTo(spark.x + 3, spark.y - 3);
    context.moveTo(spark.x - 2, spark.y - 3);
    context.lineTo(spark.x + 2, spark.y + 3);
    context.stroke();
    context.restore();
  });
}

function drawAmberCore(extractionProgress = 0) {
  const level = game.levelFive;
  const time = game.elapsedTime;
  const stability = level.coreStability;
  const stabilityRatio = Math.max(0, Math.min(1, stability / 100));
  const severity = 1 - stabilityRatio;
  const danger = stability <= LEVEL_FIVE_DANGER_STABILITY;
  const unstable = stability <= 70;
  const pulseRate = danger ? 6.5 : unstable ? 3.8 : 2.4;
  const pulse = game.reducedMotion
    ? 0
    : Math.sin(time * pulseRate) * (4 + severity * 7);
  const flicker = game.reducedMotion
    ? 1
    : danger
      ? 0.76 + Math.abs(Math.sin(time * 13)) * 0.24
      : unstable
        ? 0.88 + Math.sin(time * 4.5) * 0.12
        : 0.96 + Math.sin(time * 2.4) * 0.04;
  const glowColor = danger ? "#ff704f" : unstable ? "#ffc05a" : "#ffd578";
  const ringColor = danger
    ? "rgba(255, 104, 69, 0.82)"
    : unstable
      ? "rgba(255, 179, 76, 0.76)"
      : "rgba(255, 213, 120, 0.68)";
  const coreRadius = Math.max(0, 57 + pulse - extractionProgress * 45);
  const haloRadius = Math.max(8, 145 + pulse * 2 + severity * 14 + extractionProgress * 100);
  const centerX = 640;
  const centerY = 350;

  context.save();
  context.globalAlpha = flicker * Math.max(0.1, 1 - extractionProgress * 0.35);
  const halo = context.createRadialGradient(centerX, centerY, 2, centerX, centerY, haloRadius);
  halo.addColorStop(0, danger
    ? "rgba(255, 91, 48, 0.58)"
    : unstable
      ? "rgba(255, 165, 59, 0.54)"
      : "rgba(255, 205, 100, 0.52)");
  halo.addColorStop(0.42, danger ? "rgba(210, 67, 34, 0.28)" : "rgba(210, 117, 34, 0.24)");
  halo.addColorStop(1, "rgba(166, 81, 26, 0)");
  context.fillStyle = halo;
  context.beginPath();
  context.arc(centerX, centerY, haloRadius, 0, Math.PI * 2);
  context.fill();

  context.save();
  context.globalCompositeOperation = "lighter";
  context.globalAlpha = (danger ? 0.36 : unstable ? 0.28 : 0.2) * flicker;
  context.strokeStyle = ringColor;
  context.lineWidth = danger ? 3 : 2;
  context.shadowColor = glowColor;
  context.shadowBlur = danger ? 22 : 14;
  const resonancePulse = game.reducedMotion ? 0 : Math.sin(time * pulseRate) * (8 + severity * 9);
  context.beginPath();
  context.ellipse(
    centerX,
    centerY,
    104 + severity * 10 + resonancePulse,
    58 + severity * 7 + resonancePulse * 0.55,
    0,
    0,
    Math.PI * 2,
  );
  context.stroke();
  context.restore();

  context.translate(centerX, centerY);
  context.rotate(game.reducedMotion ? 0 : time * (danger ? 0.24 : unstable ? 0.17 : 0.12));
  context.strokeStyle = ringColor;
  context.lineWidth = danger ? 2.8 : 2;
  context.shadowColor = glowColor;
  context.shadowBlur = danger ? 13 : 7;
  [coreRadius + 24, coreRadius + 43].forEach((radius, index) => {
    context.beginPath();
    context.ellipse(0, 0, radius * 1.55, radius * (index ? 0.62 : 0.78), index * 0.26, 0, Math.PI * 2);
    context.stroke();
  });
  context.shadowBlur = 0;

  const crystalGlow = context.createRadialGradient(-12, -16, 2, 0, 0, coreRadius);
  crystalGlow.addColorStop(0, "#fff4ba");
  crystalGlow.addColorStop(0.36, danger ? "#ff8a4c" : unstable ? "#ffb94e" : "#f7c75d");
  crystalGlow.addColorStop(1, danger ? "#a83b25" : "#a94e22");
  context.fillStyle = crystalGlow;
  context.shadowColor = glowColor;
  context.shadowBlur = 30 + severity * 16 + pulse * 0.45;
  context.beginPath();
  for (let index = 0; index < 8; index += 1) {
    const angle = -Math.PI / 2 + index * Math.PI / 4;
    const radius = index % 2 === 0 ? coreRadius : coreRadius * 0.72;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  }
  context.closePath();
  context.fill();
  context.shadowBlur = 0;

  if (stability <= 65) {
    context.save();
    context.globalAlpha = Math.min(1, (65 - stability) / 30);
    context.strokeStyle = danger ? "rgba(91, 29, 21, 0.9)" : "rgba(128, 69, 26, 0.72)";
    context.lineWidth = 1 + severity;
    context.lineCap = "round";
    context.beginPath();
    context.moveTo(-coreRadius * 0.14, -coreRadius * 0.77);
    context.lineTo(-coreRadius * 0.02, -coreRadius * 0.3);
    context.lineTo(-coreRadius * 0.28, coreRadius * 0.02);
    context.lineTo(-coreRadius * 0.13, coreRadius * 0.45);
    context.moveTo(coreRadius * 0.39, -coreRadius * 0.39);
    context.lineTo(coreRadius * 0.08, -coreRadius * 0.12);
    context.lineTo(coreRadius * 0.31, coreRadius * 0.21);
    context.stroke();
    context.restore();
  }

  context.globalAlpha *= 0.55;
  context.fillStyle = "#fff0ad";
  context.beginPath();
  context.moveTo(-coreRadius * 0.72, 0);
  context.lineTo(0, -coreRadius);
  context.lineTo(0, coreRadius * 0.15);
  context.closePath();
  context.fill();
  context.fillStyle = "#ffdd82";
  context.beginPath();
  context.moveTo(0, -coreRadius);
  context.lineTo(coreRadius * 0.72, 0);
  context.lineTo(0, coreRadius * 0.15);
  context.closePath();
  context.fill();
  context.restore();

  level.coreParticles.forEach((particle) => {
    const motionTime = game.reducedMotion ? 0 : time;
    const angle = particle.angle + motionTime * particle.speed * (1 + severity * 0.7);
    const radius = particle.radius
      + (game.reducedMotion ? 0 : Math.sin(time * 4 + particle.angle) * severity * 6);
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius * 0.72;
    const color = danger ? "#ff8b57" : unstable ? "#ffd08b" : "#ffe5a0";
    const twinkle = game.reducedMotion
      ? 1
      : 0.72 + (Math.sin(time * 5 + particle.angle * 2) + 1) * 0.14;
    context.save();
    context.globalCompositeOperation = "lighter";
    context.globalAlpha = particle.alpha * twinkle * Math.max(0.15, 1 - extractionProgress * 0.4);
    context.strokeStyle = color;
    context.lineWidth = particle.size * 0.7;
    context.shadowColor = glowColor;
    context.shadowBlur = game.reducedMotion ? 0 : 6 + severity * 7;
    if (!game.reducedMotion) {
      context.beginPath();
      context.moveTo(
        centerX + Math.cos(angle - 0.055) * radius,
        centerY + Math.sin(angle - 0.055) * radius * 0.72,
      );
      context.lineTo(x, y);
      context.stroke();
    }
    context.fillStyle = color;
    context.beginPath();
    context.arc(x, y, particle.size * (1 + severity * 0.25), 0, Math.PI * 2);
    context.fill();
    context.restore();
  });
}

function drawFinalExtractionParticles() {
  game.levelFive.sparks.forEach((spark) => {
    context.save();
    context.globalAlpha = Math.min(1, spark.life / 1.2);
    context.fillStyle = "#ffd77a";
    context.shadowColor = "#ffae3d";
    context.shadowBlur = 12;
    context.beginPath();
    context.arc(spark.x, spark.y, 2.2, 0, Math.PI * 2);
    context.fill();
    context.restore();
  });
}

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
  drawText(
    game.finalRecord.completed
      ? `CAMPAIGN COMPLETE  ·  BEST FINAL SCORE ${game.finalRecord.highScore}`
      : `EXPEDITION RECORD  ${game.unlockedLevel} / ${LEVELS.length}`,
    640,
    550,
    11,
    game.finalRecord.completed ? "#e5bd72" : "#a58b68",
    500,
  );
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
  drawText("In Level 1, match each ore to its required node and density.", 640, 350, 15, "#e1c49a");
  drawText("Press 1-3 for nodes. Press 7-9 for Light, Medium or Heavy drums.", 640, 390, 15, "#e1c49a");
  drawText("Level 3: dodge resin. Level 4/5 Stage 3: 4-6 select machines; R repairs.", 640, 430, 14, "#e1c49a");
  drawText("Level 2 and Level 5 Stage 2 reverse every third activation; SPACE/E process, ESC pauses.", 640, 460, 12, "#e1c49a");
  drawButton({
    id: "close-help",
    label: "BACK TO MENU",
    x: 490,
    y: 500,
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
      if (level.number === 1) resetLevelOne();
      if (level.number === 2) resetLevelTwo();
      if (level.number === 3) resetLevelThree();
      if (level.number === 4) resetLevelFour();
      if (level.number === 5) resetLevelFive();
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

function getCentrifugeActivationProgress() {
  const age = game.elapsedTime - game.centrifuge.activationStartedAt;
  return age >= 0 && age < 0.8 ? age / 0.8 : null;
}

function getCentrifugeActivationColor() {
  if (game.centrifuge.activationResult === "correct") return "#a7d36f";
  if (game.centrifuge.activationResult === "incorrect") return "#e77860";
  if (game.centrifuge.activationResult === "blocked") return "#f5c66f";
  return "#ffd58a";
}

function drawCentrifugeRotor(node, index) {
  const selected = game.centrifuge.selectedNode === index;
  const activationProgress = getCentrifugeActivationProgress();
  const activated = activationProgress !== null
    && game.centrifuge.activationNode === index;
  const spinEase = activated
    ? 1 - (1 - activationProgress) ** 3
    : 0;
  const idleRotation = game.reducedMotion
    ? 0
    : game.elapsedTime * (selected ? 0.72 : 0.24);
  const activationTurns = game.reducedMotion ? 1 : 2;
  const rotation = idleRotation + spinEase * activationTurns * Math.PI * 2;
  const rotorColor = activated
    ? getCentrifugeActivationColor()
    : selected ? "#f0c875" : "#c29455";

  context.save();
  context.translate(node.x, node.y);
  context.rotate(rotation);
  context.globalAlpha = selected ? 0.96 : 0.74;
  context.fillStyle = rotorColor;
  context.strokeStyle = "rgba(255, 227, 169, 0.72)";
  context.lineWidth = 1;

  for (let blade = 0; blade < 3; blade += 1) {
    context.save();
    context.rotate(blade * Math.PI * 2 / 3);
    context.beginPath();
    context.moveTo(4, -3);
    context.lineTo(15, -5);
    context.lineTo(21, 0);
    context.lineTo(15, 5);
    context.lineTo(4, 3);
    context.closePath();
    context.fill();
    context.stroke();
    context.restore();
  }

  context.globalAlpha = 1;
  context.fillStyle = "#f8dfa9";
  context.beginPath();
  context.arc(0, 0, 4, 0, Math.PI * 2);
  context.fill();
  context.restore();

  if (activated) {
    const radius = 30 + (game.reducedMotion ? 0 : activationProgress * 48);
    context.save();
    context.globalAlpha = (1 - activationProgress) * 0.85;
    context.strokeStyle = getCentrifugeActivationColor();
    context.lineWidth = 3;
    context.beginPath();
    context.arc(node.x, node.y, radius, 0, Math.PI * 2);
    context.stroke();
    context.restore();
  }
}

function drawConveyorBelt(level) {
  const direction = level.conveyorDirection;
  const beltX = 320;
  const beltY = 258;
  const beltWidth = 640;
  const beltHeight = 30;
  const spacing = 58;
  const reversalAge = game.elapsedTime - level.conveyorReversalStartedAt;
  const reversalActive = reversalAge >= 0 && reversalAge < 1.5;
  const beltColor = reversalActive ? "#ffe19a" : "#c58a42";
  const scroll = game.reducedMotion
    ? 0
    : ((game.elapsedTime * 78 * direction) % spacing + spacing) % spacing;

  context.save();
  roundRectPath(beltX, beltY, beltWidth, beltHeight, 8);
  context.fillStyle = "rgba(25, 18, 12, 0.94)";
  context.fill();
  context.strokeStyle = "rgba(215, 153, 74, 0.72)";
  context.lineWidth = 1.5;
  context.stroke();
  context.strokeStyle = "rgba(246, 190, 105, 0.38)";
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(beltX + 9, beltY + 5);
  context.lineTo(beltX + beltWidth - 9, beltY + 5);
  context.moveTo(beltX + 9, beltY + beltHeight - 5);
  context.lineTo(beltX + beltWidth - 9, beltY + beltHeight - 5);
  context.stroke();

  for (let index = -1; index < 13; index += 1) {
    const x = beltX + 20 + index * spacing + scroll;
    if (x < beltX + 8 || x > beltX + beltWidth - 8) continue;

    context.strokeStyle = beltColor;
    context.lineWidth = 2.4;
    context.lineCap = "round";
    context.beginPath();
    if (direction > 0) {
      context.moveTo(x - 5, beltY + 10);
      context.lineTo(x + 1, beltY + beltHeight / 2);
      context.lineTo(x - 5, beltY + beltHeight - 10);
      context.moveTo(x + 2, beltY + 10);
      context.lineTo(x + 8, beltY + beltHeight / 2);
      context.lineTo(x + 2, beltY + beltHeight - 10);
    } else {
      context.moveTo(x + 5, beltY + 10);
      context.lineTo(x - 1, beltY + beltHeight / 2);
      context.lineTo(x + 5, beltY + beltHeight - 10);
      context.moveTo(x - 2, beltY + 10);
      context.lineTo(x - 8, beltY + beltHeight / 2);
      context.lineTo(x - 2, beltY + beltHeight - 10);
    }
    context.stroke();
  }
  context.restore();

  const indicatorText = reversalActive
    ? `DIRECTION REVERSED · ${direction > 0 ? "→ FORWARD" : "← REVERSE"}`
    : `CONVEYOR FLOW · ${direction > 0 ? "→ FORWARD" : "← REVERSE"}`;
  context.save();
  roundRectPath(440, 213, 400, 34, 8);
  context.fillStyle = reversalActive
    ? `rgba(91, 61, 31, ${0.72 + (game.reducedMotion ? 0 : Math.sin(game.elapsedTime * 16) * 0.18)})`
    : "rgba(27, 20, 13, 0.94)";
  context.fill();
  context.strokeStyle = reversalActive ? "#ffe19a" : "rgba(215, 153, 74, 0.58)";
  context.lineWidth = reversalActive ? 2 : 1;
  context.stroke();
  drawText(indicatorText, 640, 235, 12, reversalActive ? "#fff0bc" : "#e4bd7a", 700);
  context.restore();
}

function drawLevelTwoConveyor() {
  drawConveyorBelt(game.levelTwo);
}

function drawLevelFiveConveyor() {
  drawConveyorBelt(game.levelFive);
}

function drawPlayingScreen() {
  drawText(`EXPEDITION ${String(game.currentLevel).padStart(2, "0")}`, 640, 86, 13, "#e4b45f", 600);
  drawText(LEVELS[game.currentLevel - 1].title, 640, 117, 24, "#f0d39d", 600);
  if (game.currentLevel === 2) {
    drawLevelTwoConveyor();
  } else if (game.currentLevel === 5) {
    drawAmberCore();
    if (getLevelFiveStage() === 2) drawLevelFiveConveyor();
  }

  if (game.currentLevel === 1) {
    const ore = getCurrentLevelOneOre();
    const requiredDensity = ore.density.toUpperCase();
    drawText("SEPARATE THE INCOMING ORE", 640, 145, 11, "#c0a37b", 600);
    drawText(
      `CURRENT ORE: ${ore.name}  ·  REQUIRED: NODE ${["A", "B", "C"][ore.node]} / ${requiredDensity}`,
      640,
      166,
      13,
      "#f1d59f",
      600,
    );
  } else if (game.currentLevel === 2) {
    const ore = getCurrentLevelTwoOre();
    const requiredNode = getLevelTwoRequiredNode(ore);
    drawText("MATCH NODE + DENSITY · CONVEYOR REVERSES EVERY THIRD ACTIVATION", 640, 145, 10, "#c0a37b", 600);
    drawText(
      `CURRENT ORE: ${ore.name}  ·  DENSITY: ${ore.density.toUpperCase()}  ·  ROUTE: NODE ${["A", "B", "C"][requiredNode]}`,
      640,
      166,
      12,
      "#f1d59f",
      600,
    );
    drawText(
      `PROCESS ${LEVEL_TWO_TARGET} ORES  ·  ERRORS ${game.levelTwo.mistakes + game.levelTwo.missed}/${LEVEL_TWO_MAX_ERRORS}  ·  ACTIVATIONS ${game.levelTwo.conveyorActivations % 3}/3`,
      640,
      187,
      10,
      "#c9ab7f",
      600,
    );
  } else if (game.currentLevel === 3) {
    const ore = getCurrentLevelThreeOre();
    const remainingErrors = LEVEL_THREE_MAX_ERRORS
      - game.levelThree.mistakes
      - game.levelThree.missed;
    drawText("MATCH NODE + DENSITY · WATCH THE SELECTED NODE FOR FALLING RESIN", 640, 145, 10, "#c0a37b", 600);
    drawText(
      `CURRENT ORE: ${ore.name}  ·  DENSITY: ${ore.density.toUpperCase()}  ·  ROUTE: NODE ${["A", "B", "C"][ore.node]}`,
      640,
      166,
      12,
      "#f1d59f",
      600,
    );
    drawText(
      `PROCESS ${LEVEL_THREE_TARGET} ORES  ·  ERRORS LEFT ${remainingErrors}  ·  ORE TIME ${Math.ceil(game.levelThree.oreTimeRemaining)}s`,
      640,
      187,
      10,
      "#c9ab7f",
      600,
    );
    const pressure = game.levelThree.resinPressure;
    const pressureColor = pressure >= LEVEL_THREE_DANGER_PRESSURE ? "#e56d4e" : "#d99742";
    drawText(
      `RESIN PRESSURE ${pressure}%`,
      410,
      215,
      10,
      pressure >= LEVEL_THREE_DANGER_PRESSURE ? "#ff8669" : "#c9ab7f",
      700,
      "left",
    );
    roundRectPath(410, 226, 460, 12, 6);
    context.fillStyle = "rgba(12, 9, 7, 0.9)";
    context.fill();
    roundRectPath(412, 228, 456 * pressure / LEVEL_THREE_CRITICAL_PRESSURE, 8, 4);
    context.fillStyle = pressureColor;
    context.fill();
    if (pressure >= LEVEL_THREE_DANGER_PRESSURE) {
      drawText("DANGER — KEEP RESIN BELOW 100%", 640, 248, 10, "#ff8669", 700);
    }
  } else if (game.currentLevel === 4) {
    const ore = getCurrentLevelFourOre();
    drawText("CHOOSE THE REQUIRED MACHINE, NODE AND DENSITY · REPAIR FAULTS WITH R", 640, 145, 10, "#c0a37b", 600);
    drawText(
      `CURRENT ORE: ${ore.name}  ·  DENSITY: ${ore.density.toUpperCase()}  ·  NODE ${["A", "B", "C"][ore.node]}  ·  MACHINE ${["A", "B", "C"][ore.machine]}`,
      640,
      166,
      11,
      "#f1d59f",
      600,
    );
    drawText(
      `PROCESS ${LEVEL_FOUR_TARGET} ORES  ·  ERRORS ${game.levelFour.mistakes + game.levelFour.missed}/${LEVEL_FOUR_MAX_ERRORS}  ·  ORE TIME ${Math.ceil(game.levelFour.oreTimeRemaining)}s`,
      640,
      187,
      10,
      "#c9ab7f",
      600,
    );
  } else if (game.currentLevel === 5) {
    const level = game.levelFive;
    const stage = getLevelFiveStage();
    const ore = getCurrentLevelFiveOre();
    const requiredNode = getLevelFiveRequiredNode(ore, stage);
    const stageProgress = level.collected % LEVEL_FIVE_STAGE_SIZE;
    const objective = stage === 1
      ? "STAGE 1 · SEPARATE 10 ORES"
      : stage === 2
        ? "STAGE 2 · CONVEYOR REVERSES EVERY THIRD ACTIVATION"
        : "STAGE 3 · DODGE RESIN AND REPAIR MALFUNCTIONING MACHINES";
    drawText(objective, 640, 145, 10, "#c0a37b", 600);
    drawText(
      `CURRENT ORE: ${ore.name}  ·  DENSITY: ${ore.density.toUpperCase()}  ·  NODE ${["A", "B", "C"][requiredNode]}`
      + (stage === 3 ? `  ·  MACHINE ${["A", "B", "C"][ore.machine]}` : ""),
      640,
      166,
      11,
      "#f1d59f",
      600,
    );
    drawText(
      `STAGE ${stage}/3  ·  STAGE PROGRESS ${stageProgress}/${LEVEL_FIVE_STAGE_SIZE}  ·  TOTAL ${level.collected}/${LEVEL_FIVE_TARGET}  ·  WRONG ${level.mistakes} / MISSED ${level.missed}`,
      640,
      187,
      10,
      "#c9ab7f",
      600,
    );
    if (level.coreStability <= LEVEL_FIVE_DANGER_STABILITY) {
      drawText("WARNING · AMBER CORE STABILITY DANGEROUS", 640, 203, 10, "#ff795e", 700);
    }
  } else {
    drawText("Select a centrifuge node and density drum.", 640, 151, 12, "#c0a37b");
  }

  if (game.currentLevel === 1) drawOreSpawn(getCurrentLevelOneOre());
  if (game.currentLevel === 2) drawOreSpawn(getCurrentLevelTwoOre());
  if (game.currentLevel === 3) drawOreSpawn(getCurrentLevelThreeOre());
  if (game.currentLevel === 4) drawOreSpawn(getCurrentLevelFourOre());
  if (game.currentLevel === 5) drawOreSpawn(getCurrentLevelFiveOre());

  const nodes = [
    {
      x: game.currentLevel === 5 ? 400 : 410,
      y: game.currentLevel === 5 || game.currentLevel === 2
        ? 350
        : game.currentLevel === 4 ? 330 : 300,
      label: "NODE A",
    },
    {
      x: game.currentLevel === 5 ? 880 : 640,
      y: game.currentLevel === 5 || game.currentLevel === 2
        ? 350
        : game.currentLevel === 4 ? 330 : 300,
      label: "NODE B",
    },
    {
      x: game.currentLevel === 5 ? 640 : 870,
      y: game.currentLevel === 5
        ? 440
        : game.currentLevel === 2 ? 350 : game.currentLevel === 4 ? 330 : 300,
      label: "NODE C",
    },
  ];
  const drumY = game.currentLevel === 5 ? 530 : 448;
  const drumHeight = game.currentLevel === 5 ? 64 : 76;
  const drums = [
    { id: "light", label: "LIGHT", x: 400, y: drumY, width: 170, height: drumHeight, density: "LOW" },
    { id: "medium", label: "MEDIUM", x: 555, y: drumY, width: 170, height: drumHeight, density: "MID" },
    { id: "heavy", label: "HEAVY", x: 710, y: drumY, width: 170, height: drumHeight, density: "HIGH" },
  ];
  const activeOre = getCurrentOreForDensityFeedback();
  const recentDensityFeedback = game.centrifuge.feedbackTime > 0
    ? game.centrifuge.densityFeedback
    : null;

  game.centrifuge.nodeBounds = nodes.map((node) => ({
    x: node.x - 58,
    y: node.y - 58,
    width: 116,
    height: 116,
  }));
  game.centrifuge.drumBounds = drums.map((drum) => ({
    id: drum.id,
    x: drum.x,
    y: drum.y,
    width: drum.width,
    height: drum.height,
  }));
  if (game.currentLevel === 4) drawLevelFourMachines();
  if (game.currentLevel === 5 && getLevelFiveStage() === 3) drawLevelFiveMachines();

  context.save();
  context.strokeStyle = "rgba(217, 151, 66, 0.34)";
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(nodes[0].x, nodes[0].y);
  context.lineTo(nodes[1].x, nodes[1].y);
  context.lineTo(nodes[2].x, nodes[2].y);
  context.stroke();
  context.restore();

  nodes.forEach((node, index) => {
    const selected = game.centrifuge.selectedNode === index;
    const hover = game.input.mouse.inside
      && isPointInside(game.input.mouse, game.centrifuge.nodeBounds[index]);
    context.save();
    context.beginPath();
    context.arc(node.x, node.y, selected ? 58 : 48, 0, Math.PI * 2);
    context.fillStyle = selected ? "rgba(217, 151, 66, 0.22)" : "rgba(48, 37, 27, 0.92)";
    context.fill();
    context.strokeStyle = selected || hover ? "#ffd58a" : "rgba(217, 151, 66, 0.58)";
    context.lineWidth = selected ? 5 : hover ? 3 : 2;
    if (selected) {
      context.shadowColor = "rgba(255, 190, 82, 0.75)";
      context.shadowBlur = 18;
    }
    context.stroke();
    context.beginPath();
    context.arc(node.x, node.y, 25, 0, Math.PI * 2);
    context.fillStyle = selected ? "#b76d29" : "#57422e";
    context.fill();
    context.strokeStyle = selected ? "#ffe1a2" : "#9d7a50";
    context.stroke();
    context.restore();
    drawCentrifugeRotor(node, index);
    drawText(node.label, node.x, node.y + 78, 10, selected ? "#f2c778" : "#b79b76", 600);
  });

  drums.forEach((drum) => {
    const selected = game.centrifuge.selectedDrum === drum.id;
    const required = activeOre && activeOre.density === drum.id;
    const densityFeedback = recentDensityFeedback
      && recentDensityFeedback.selectedDensity === drum.id
      ? recentDensityFeedback
      : null;
    const matches = densityFeedback
      ? densityFeedback.matches
      : selected && activeOre && activeOre.density === drum.id;
    const selectedColor = matches ? "#a7d36f" : "#e77860";
    const densityVisual = ORE_DENSITY_VISUALS[drum.id];
    const hover = game.input.mouse.inside
      && isPointInside(game.input.mouse, game.centrifuge.drumBounds.find((bounds) => bounds.id === drum.id));
    context.save();
    roundRectPath(drum.x, drum.y, drum.width, drum.height, 10);
    context.fillStyle = selected ? "rgba(121, 74, 31, 0.96)" : "rgba(38, 30, 22, 0.96)";
    context.fill();
    context.strokeStyle = selected
      ? selectedColor
      : required
        ? densityVisual.color
        : hover ? "#ffd58a" : "rgba(217, 151, 66, 0.48)";
    context.lineWidth = selected ? 3 : required ? 2.5 : 1.5;
    if (selected) {
      context.shadowColor = selectedColor;
      context.shadowBlur = 14;
    } else if (required) {
      context.shadowColor = densityVisual.color;
      context.shadowBlur = 9;
    }
    context.stroke();
    context.restore();
    if (required) {
      drawText("REQUIRED", drum.x + drum.width / 2, drum.y + 13, 7, densityVisual.color, 700);
    }
    drawText(drum.label, drum.x + drum.width / 2, drum.y + 27, 14, selected ? "#fff0bd" : "#d8bc90", 600);
    drawText(drum.density, drum.x + drum.width / 2, drum.y + 51, 9, "#9c8060", 600);
    if (selected && activeOre) {
      const densityStatus = densityFeedback
        ? densityFeedback.matches
          ? densityFeedback.actionCorrect ? "MATCH · SORTED" : "MATCH · CHECK ROUTE"
          : `WRONG · NEEDS ${densityFeedback.requiredDensity.toUpperCase()}`
        : activeOre.density === drum.id
          ? "DENSITY MATCH"
          : `NEEDS ${activeOre.density.toUpperCase()}`;
      const statusColor = matches ? "#a7d36f" : "#ff8b72";
      drawText(
        densityStatus,
        drum.x + drum.width / 2,
        drum.y + drum.height - 5,
        7,
        statusColor,
        700,
      );
    }
  });

  if (activeOre) {
    let densityMessage;
    let densityMatches;
    if (recentDensityFeedback) {
      densityMatches = recentDensityFeedback.matches;
      if (recentDensityFeedback.selectedDensity === null) {
        densityMessage = `SELECT ${recentDensityFeedback.requiredDensity.toUpperCase()} DRUM`;
      } else if (recentDensityFeedback.matches) {
        densityMessage = recentDensityFeedback.actionCorrect
          ? `${recentDensityFeedback.requiredDensity.toUpperCase()} MATCH · SORTED`
          : `${recentDensityFeedback.requiredDensity.toUpperCase()} MATCH · CHECK ROUTE`;
      } else {
        densityMessage =
          `${recentDensityFeedback.selectedDensity.toUpperCase()} WRONG · NEED ${recentDensityFeedback.requiredDensity.toUpperCase()}`;
      }
    } else if (game.centrifuge.selectedDrum) {
      densityMatches = game.centrifuge.selectedDrum === activeOre.density;
      densityMessage = densityMatches
        ? `${activeOre.density.toUpperCase()} DENSITY MATCH`
        : `${game.centrifuge.selectedDrum.toUpperCase()} WRONG · NEED ${activeOre.density.toUpperCase()}`;
    } else {
      densityMatches = null;
      densityMessage = `REQUIRED DENSITY · ${activeOre.density.toUpperCase()}`;
    }

    const densityColor = densityMatches
      ? "#a7d36f"
      : (recentDensityFeedback
        ? recentDensityFeedback.selectedDensity === null
        : !game.centrifuge.selectedDrum)
        ? "#f0c875"
        : "#ff8b72";
    if (game.currentLevel === 5) {
      roundRectPath(970, 540, 260, 34, 7);
      context.fillStyle = "rgba(13, 10, 8, 0.9)";
      context.fill();
      context.strokeStyle = densityColor;
      context.lineWidth = 1.5;
      context.stroke();
      drawText(densityMessage, 1100, 561, 10, densityColor, 700);
    } else {
      roundRectPath(400, 566, 480, 26, 6);
      context.fillStyle = "rgba(13, 10, 8, 0.88)";
      context.fill();
      context.strokeStyle = densityColor;
      context.lineWidth = 1.5;
      context.stroke();
      drawText(densityMessage, 640, 583, 12, densityColor, 700);
    }
  }

  if (game.currentLevel === 3) drawLevelThreeHazards();
  if (game.currentLevel === 5 && getLevelFiveStage() === 3) {
    drawResinEffects(game.levelFive);
  }

  const activationProgress = getCentrifugeActivationProgress();
  const selectedDrum = drums.find((drum) => drum.id === game.centrifuge.selectedDrum);
  const activatingSelectedDrum = activationProgress !== null
    && selectedDrum
    && game.centrifuge.activationDrum === selectedDrum.id;
  if (game.centrifuge.feedbackTime > 0 || activatingSelectedDrum) {
    const pulse = 0.4 + Math.sin(game.elapsedTime * 12) * 0.18;
    context.save();
    context.globalAlpha = activatingSelectedDrum ? 1 - activationProgress : pulse;
    context.strokeStyle = activatingSelectedDrum
      ? getCentrifugeActivationColor()
      : recentDensityFeedback
        ? recentDensityFeedback.matches ? "#a7d36f" : "#e77860"
        : game.centrifuge.feedbackKind === "correct"
          ? "#a7d36f"
          : game.centrifuge.feedbackKind === "incorrect"
            ? "#e77860"
            : "#ffd58a";
    context.lineWidth = 4;
    if (selectedDrum) {
      const expansion = activatingSelectedDrum ? 6 + activationProgress * 12 : 6;
      roundRectPath(
        selectedDrum.x - expansion,
        selectedDrum.y - expansion,
        selectedDrum.width + expansion * 2,
        selectedDrum.height + expansion * 2,
        13,
      );
      context.stroke();
    }
    context.restore();
  }

  const nodeLabel = nodes[game.centrifuge.selectedNode].label;
  const drumLabel = game.centrifuge.selectedDrum
    ? drums.find((drum) => drum.id === game.centrifuge.selectedDrum).label
    : "NONE";
  if (game.currentLevel !== 5) {
    drawText(`${nodeLabel}  /  DRUM  ${drumLabel}`, 640, 538, 11, "#d4b483", 600);
    if (game.centrifuge.feedbackText) {
      drawText(game.centrifuge.feedbackText, 640, 558, 11, "#f4c76f", 600);
    } else {
      drawText("ARROWS / 1-3: NODE    7-9: DRUM    CLICK DRUM: SELECT    SPACE / E: ACTIVATE", 640, 558, 9, "#8f7a60", 500);
    }
  }
  if (game.currentLevel === 2) {
    const level = game.levelTwo;
    drawText(
      level.warningTime > 0
        ? level.warningText
        : "ROUTE REVERSES AFTER EVERY THIRD ACTIVATION · WATCH THE CONVEYOR ARROWS",
      640,
      625,
      10,
      level.warningTime > 0 ? "#f4c76f" : "#9d8567",
      level.warningTime > 0 ? 700 : 500,
    );
  } else if (game.currentLevel === 3) {
    const level = game.levelThree;
    const currentOre = getCurrentLevelThreeOre();
    if (level.feedbackTime > 0) {
      drawText(level.feedbackText, 640, 625, 10, level.resinPressure >= LEVEL_THREE_DANGER_PRESSURE ? "#ff8669" : "#f4c76f", 600);
    } else {
      drawText(`CURRENT: ${currentOre.name} / ${currentOre.density.toUpperCase()} · SPACE / E TO PROCESS`, 640, 625, 10, "#9d8567", 500);
    }
  } else if (game.currentLevel === 4) {
    const level = game.levelFour;
    if (!drawMachineRepairFeedback(level, LEVEL_FOUR_REPAIR_DURATION, 625)) {
      drawText(
        level.warningTime > 0
          ? level.warningText
          : "MACHINE 4-6 / CLICK · NODE 1-3 / ARROWS · DRUM 7-9 / CLICK · R REPAIR · SPACE / E PROCESS",
        640,
        625,
        9,
        level.warningTime > 0 ? "#ff8669" : "#9d8567",
        level.warningTime > 0 ? 700 : 500,
      );
    }
  } else if (game.currentLevel === 5) {
    const level = game.levelFive;
    const stabilityColor = level.coreStability <= LEVEL_FIVE_DANGER_STABILITY
      ? "#e45e49"
      : "#d99742";
    drawText(`CORE STABILITY ${level.coreStability}%`, 405, 632, 10, level.coreStability <= LEVEL_FIVE_DANGER_STABILITY ? "#ff795e" : "#c9ab7f", 700, "left");
    roundRectPath(565, 626, 310, 12, 6);
    context.fillStyle = "rgba(12, 9, 7, 0.9)";
    context.fill();
    roundRectPath(567, 628, 306 * level.coreStability / 100, 8, 4);
    context.fillStyle = stabilityColor;
    context.fill();
    if (!drawMachineRepairFeedback(level, LEVEL_FIVE_REPAIR_DURATION, 655)) {
      drawText(
        level.warningTime > 0
          ? level.warningText
          : `CONVEYOR ${level.conveyorDirection > 0 ? "FORWARD" : "REVERSE"} · RESIN ${level.resinPressure}% · NODE 1-3 / ARROWS / CLICK · DRUM 7-9 / CLICK · MACHINE 4-6 / CLICK · R REPAIR · SPACE / E`,
        640,
        655,
        9,
        level.warningTime > 0 ? "#ff795e" : "#9d8567",
        level.warningTime > 0 ? 700 : 500,
      );
    }
  } else {
    drawText("PROTOTYPE EXPEDITION", 640, 598, 10, "#9d8567", 600);
  }
  drawText("ESC  ·  PAUSE", 640, game.currentLevel === 5 ? 690 : 650, 10, "#9d8567");
  if (game.currentLevel === 3 && game.levelThree.hitFlashTime > 0) {
    context.save();
    context.fillStyle = `rgba(236, 104, 55, ${game.levelThree.hitFlashTime * 0.18})`;
    context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    context.restore();
  }
  if (game.currentLevel === 5 && game.levelFive.hitFlashTime > 0) {
    context.save();
    context.fillStyle = `rgba(236, 104, 55, ${game.levelFive.hitFlashTime * 0.18})`;
    context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
    context.restore();
  }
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

function drawFinalVictoryScreen() {
  const level = game.levelFive;
  const breakdown = level.scoreBreakdown;
  const extractionProgress = Math.min(1, level.extractionTime / 3);
  drawAmberCore(extractionProgress);
  drawFinalExtractionParticles();
  context.fillStyle = "rgba(10, 8, 6, 0.3)";
  context.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);
  drawText("AMBER CORE STABILIZED", 640, 92, 30, "#ffe1a0", 700);
  drawText("FINAL EXTRACTION COMPLETE", 640, 132, 13, "#dfb769", 600);
  drawText(
    `SUCCESSFUL ORES ${level.collected}/${LEVEL_FIVE_TARGET}  ·  WRONG ${level.mistakes}  ·  MISSED ${level.missed}`,
    640,
    458,
    12,
    "#f1d59f",
    600,
  );
  drawText(
    `TIME ${formatRunTime(level.runTime)}  ·  CORE STABILITY ${level.coreStability}%`,
    640,
    482,
    12,
    "#e7c37d",
    600,
  );
  drawText(
    `FINAL SCORE ${level.finalScore}  ·  BEST SCORE ${game.finalRecord.highScore}`,
    640,
    506,
    13,
    "#e7c37d",
    600,
  );
  drawText(
    `ORES +${breakdown.orePoints}  ·  SPEED +${breakdown.timeBonus}  ·  CORE +${breakdown.stabilityBonus}  ·  PENALTIES -${breakdown.penalties}`,
    640,
    530,
    10,
    "#c9ab7f",
    600,
  );
  drawText("YOU HAVE COMPLETED AMBER CAVERN CENTRIFUGE", 640, 558, 15, "#fff0c8", 700);
  drawButton({
    id: "final-level-select",
    label: "LEVEL SELECT",
    x: 490,
    y: 596,
    width: 300,
    height: 44,
    variant: "secondary",
    onClick: () => game.setState(GAME_STATES.LEVEL_SELECT),
  });
  drawButton({
    id: "final-main-menu",
    label: "MAIN MENU",
    x: 490,
    y: 648,
    width: 300,
    height: 42,
    variant: "secondary",
    onClick: () => game.setState(GAME_STATES.MENU),
  });
}

function drawLevelCompleteScreen() {
  if (game.currentLevel === 5) {
    drawFinalVictoryScreen();
    return;
  }

  const record = getCurrentRunRecord();
  const level = record.level;
  const breakdown = level.scoreBreakdown;
  const hasNextLevel = game.currentLevel < LEVELS.length;
  drawStatePanel(
    "LEVEL COMPLETE",
    game.currentLevel === 2
      ? `CONVEYOR STABILIZED  ·  ${game.levelTwo.collected} ORES PROCESSED`
      : game.currentLevel === 3
        ? `RESIN STABLE  ·  ${game.levelThree.collected} ORES PROCESSED`
        : game.currentLevel === 4
          ? `ALL MACHINES OPERATIONAL  ·  ${game.levelFour.collected} ORES PROCESSED`
          : `LEVEL ${game.currentLevel} CLEARED  ·  ${game.unlockedLevel} OF ${LEVELS.length} EXPEDITIONS UNLOCKED`,
  );
  drawText(
    `SUCCESSFUL ORES ${level.collected}/${record.target}  ·  WRONG ${level.mistakes}  ·  MISSED ${level.missed || 0}`,
    640,
    348,
    12,
    "#f1d59f",
    600,
  );
  drawText(
    `TIME ${formatRunTime(level.runTime)}  ·  SCORE ${level.finalScore}  ·  SPEED BONUS +${breakdown.timeBonus}  ·  PENALTIES -${breakdown.penalties}`,
    640,
    366,
    10,
    "#e4b45f",
    600,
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
        if (game.currentLevel === 2) resetLevelTwo();
        if (game.currentLevel === 3) resetLevelThree();
        if (game.currentLevel === 4) resetLevelFour();
        if (game.currentLevel === 5) resetLevelFive();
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
  if (game.currentLevel === 2) {
    drawStatePanel(
      "CONVEYOR LOST SYNC",
      "TOO MANY ORE ACTIONS WERE MISSED OR INCORRECT",
    );
    drawText(
      `PROCESSED ${game.levelTwo.collected}/${LEVEL_TWO_TARGET}  ·  ERRORS ${game.levelTwo.mistakes + game.levelTwo.missed}/${LEVEL_TWO_MAX_ERRORS}`,
      640,
      350,
      13,
      "#e6b874",
      600,
    );
  } else if (game.currentLevel === 3) {
    const pressureFailure = game.levelThree.resinPressure >= LEVEL_THREE_CRITICAL_PRESSURE;
    drawStatePanel(
      pressureFailure ? "RESIN PRESSURE CRITICAL" : "EXPEDITION OVERWHELMED",
      pressureFailure
        ? "THE HARDENED RESIN HAS SEALED THE CENTRIFUGE"
        : "TOO MANY ORE ACTIONS WERE MISSED OR INCORRECT",
    );
    drawText(
      `PRESSURE ${game.levelThree.resinPressure}%  ·  ERRORS ${game.levelThree.mistakes + game.levelThree.missed}/${LEVEL_THREE_MAX_ERRORS}`,
      640,
      350,
      13,
      "#e6b874",
      600,
    );
  } else if (game.currentLevel === 4) {
    const criticalMachine = game.levelFour.machines.find((machine) => machine.damage >= 100);
    drawStatePanel(
      criticalMachine ? "MACHINE DESTROYED" : "EXPEDITION OVERWHELMED",
      criticalMachine
        ? `CENTRIFUGE ${criticalMachine.name} REACHED 100% DAMAGE`
        : "TOO MANY ORE ACTIONS WERE MISSED OR INCORRECT",
    );
    drawText(
      `PROCESSED ${game.levelFour.collected}/${LEVEL_FOUR_TARGET}  ·  ERRORS ${game.levelFour.mistakes + game.levelFour.missed}/${LEVEL_FOUR_MAX_ERRORS}`,
      640,
      350,
      13,
      "#e6b874",
      600,
    );
  } else if (game.currentLevel === 5) {
    const destroyedMachine = game.levelFive.machines.find((machine) => machine.damage >= 100);
    const failureText = game.levelFive.coreStability <= 0
      ? "THE AMBER CORE LOST ALL STABILITY"
      : game.levelFive.resinPressure >= LEVEL_FIVE_CRITICAL_PRESSURE
        ? "RESIN PRESSURE SEALED THE FINAL CHAMBER"
        : destroyedMachine
          ? `CENTRIFUGE ${destroyedMachine.name} REACHED 100% DAMAGE`
          : "THE FINAL EXTRACTION COULD NOT BE COMPLETED";
    drawStatePanel("AMBER CORE COLLAPSE", failureText);
    drawText(
      `STAGE ${getLevelFiveStage()}  ·  PROCESSED ${game.levelFive.collected}/${LEVEL_FIVE_TARGET}  ·  STABILITY ${game.levelFive.coreStability}%`,
      640,
      350,
      13,
      "#e6b874",
      600,
    );
  } else {
    drawStatePanel("EXPEDITION ENDED", "THE CAVERN WILL BE HERE WHEN YOU ARE READY");
  }
  const record = getCurrentRunRecord();
  if (record) {
    if (game.currentLevel === 1) {
      drawText(
        `SUCCESSFUL ORES ${record.level.collected}/${record.target}  ·  MISTAKES ${record.level.mistakes}`,
        640,
        350,
        12,
        "#e6b874",
        600,
      );
    }
    drawText(
      `RUN TIME ${formatRunTime(record.level.runTime)}  ·  FINAL SCORE ${record.level.finalScore}`,
      640,
      370,
      11,
      "#e6b874",
      600,
    );
  }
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
  game.centrifuge.machineBounds = [];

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

  updateGameHud();
  updateCanvasCursor();
}

function update(deltaTime) {
  game.elapsedTime += deltaTime;
  game.stateTime += deltaTime;
  if (game.state === GAME_STATES.PLAYING) {
    game.runElapsedTime += deltaTime;
  }
  updateDustParticles(deltaTime);
  game.noticeTime = Math.max(0, game.noticeTime - deltaTime);
  if (game.state === GAME_STATES.PLAYING && game.currentLevel === 2) {
    updateLevelTwo(deltaTime);
  }
  if (game.state === GAME_STATES.PLAYING && game.currentLevel === 3) {
    updateLevelThreeHazards(deltaTime);
    if (game.state === GAME_STATES.PLAYING) {
      game.levelThree.oreTimeRemaining -= deltaTime;
      if (game.levelThree.oreTimeRemaining <= 0) {
        recordLevelThreeError("missed");
        if (game.state === GAME_STATES.PLAYING) {
          advanceLevelThreeOre();
          game.levelThree.feedbackText = "ORE MISSED · A NEW ORE IS INCOMING";
          game.levelThree.feedbackTime = 1.4;
          playGameSound("incorrect");
        }
      }
    }
  }
  if (game.state === GAME_STATES.PLAYING && game.currentLevel === 4) {
    updateLevelFour(deltaTime);
  }
  if (game.state === GAME_STATES.PLAYING && game.currentLevel === 5) {
    updateLevelFive(deltaTime);
  }
  if (game.state === GAME_STATES.LEVEL_COMPLETE && game.currentLevel === 5) {
    const level = game.levelFive;
    level.extractionTime += deltaTime;
    level.sparks = level.sparks.filter((spark) => {
      spark.x += spark.vx * deltaTime;
      spark.y += spark.vy * deltaTime;
      spark.vy += 45 * deltaTime;
      spark.life -= deltaTime;
      return spark.life > 0;
    });
  }
  if (game.state === GAME_STATES.PLAYING) {
    game.centrifuge.activationCooldown = Math.max(0, game.centrifuge.activationCooldown - deltaTime);
    game.centrifuge.feedbackTime = Math.max(0, game.centrifuge.feedbackTime - deltaTime);
    if (game.centrifuge.feedbackTime === 0) {
      game.centrifuge.densityFeedback = null;
    }
    if (
      game.centrifuge.feedbackTime === 0
      && (
        game.centrifuge.feedbackText.includes("ACTIVATED")
        || game.centrifuge.feedbackKind
      )
    ) {
      game.centrifuge.feedbackText = "";
      game.centrifuge.feedbackKind = "";
    }
  }

  if (game.state === GAME_STATES.INTRO && game.stateTime >= INTRO_DURATION) {
    game.setState(GAME_STATES.PLAYING);
    startOreAnimation();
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

function playGameSound(effectName) {
  if (!game.soundEnabled) return;

  if (!Object.prototype.hasOwnProperty.call(GAME_SOUND_EFFECTS, effectName)) {
    throw new Error(`Unknown game sound effect: ${effectName}`);
  }
  const notes = GAME_SOUND_EFFECTS[effectName];

  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    console.warn("Web Audio is unavailable; gameplay sounds cannot be played.");
    return;
  }

  if (!game.audioContext) game.audioContext = new AudioContextConstructor();
  const audio = game.audioContext;
  const playPattern = () => {
    const startTime = audio.currentTime;
    notes.forEach((note) => {
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      const noteStart = startTime + note.delay;
      oscillator.type = note.waveform;
      oscillator.frequency.setValueAtTime(note.startFrequency, noteStart);
      if (note.startFrequency !== note.endFrequency) {
        oscillator.frequency.exponentialRampToValueAtTime(
          note.endFrequency,
          noteStart + note.duration,
        );
      }
      gain.gain.setValueAtTime(0.001, noteStart);
      gain.gain.exponentialRampToValueAtTime(note.volume, noteStart + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, noteStart + note.duration);
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.start(noteStart);
      oscillator.stop(noteStart + note.duration);
    });
  };

  if (audio.state === "suspended") {
    audio.resume().then(playPattern).catch((error) => {
      console.error("Unable to resume gameplay audio.", error);
    });
  } else {
    playPattern();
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

function activateSelectedDrum() {
  if (game.state !== GAME_STATES.PLAYING) return;
  if (game.centrifuge.activationCooldown > 0) return;
  if (game.currentLevel === 4) {
    const level = game.levelFour;
    const machineIndex = level.selectedMachine;
    const machine = level.machines[machineIndex];
    if (machine.malfunctioning || level.repairMachineIndex === machineIndex) {
      triggerCentrifugeActivation("blocked");
      game.centrifuge.activationCooldown = 0.55;
      level.warningText = `MACHINE ${machine.name} UNAVAILABLE · REPAIR BEFORE USE`;
      level.warningTime = 1.5;
      playGameSound("incorrect");
      return;
    }
  }
  if (game.currentLevel === 5 && getLevelFiveStage() === 3) {
    const level = game.levelFive;
    const machine = level.machines[level.selectedMachine];
    if (machine.malfunctioning || level.repairMachineIndex === level.selectedMachine) {
      triggerCentrifugeActivation("blocked");
      game.centrifuge.activationCooldown = 0.55;
      level.warningText = `MACHINE ${machine.name} UNAVAILABLE · REPAIR BEFORE USE`;
      level.warningTime = 1.5;
      playGameSound("incorrect");
      return;
    }
  }
  if (!game.centrifuge.selectedDrum) {
    triggerCentrifugeActivation("incorrect");
    const ore = getCurrentOreForDensityFeedback();
    if (ore) {
      setDensityFeedback(ore, null, false);
      game.centrifuge.feedbackTime = 0.75;
    }
    if (game.currentLevel === 3) {
      game.centrifuge.activationCooldown = 0.55;
      game.levelThree.feedbackText = "NO DENSITY DRUM SELECTED · ACTION COUNTED";
      game.levelThree.feedbackTime = 1.4;
      recordLevelThreeError("incorrect");
      playGameSound("incorrect");
      return;
    }
    if (game.currentLevel === 2) {
      game.centrifuge.activationCooldown = 0.55;
      game.levelTwo.warningText = "NO DENSITY DRUM SELECTED · ACTION COUNTED";
      game.levelTwo.warningTime = 1.5;
      recordLevelTwoError("incorrect");
      advanceLevelTwoConveyor();
      playGameSound("incorrect");
      return;
    }
    if (game.currentLevel === 4) {
      game.centrifuge.activationCooldown = 0.55;
      game.levelFour.warningText = "NO DENSITY DRUM SELECTED · ACTION COUNTED";
      game.levelFour.warningTime = 1.5;
      recordLevelFourError("incorrect");
      const machine = game.levelFour.machines[game.levelFour.selectedMachine];
      machine.damage = Math.min(100, machine.damage + LEVEL_FOUR_WRONG_DAMAGE);
      if (machine.damage >= 100) game.failLevel();
      playGameSound("incorrect");
      return;
    }
    if (game.currentLevel === 5) {
      const stage = getLevelFiveStage();
      game.centrifuge.activationCooldown = 0.55;
      game.levelFive.warningText = "NO DENSITY DRUM SELECTED · CORE STABILITY −5%";
      game.levelFive.warningTime = 1.5;
      recordLevelFiveMistake("incorrect");
      advanceLevelFiveConveyor(stage);
      playGameSound("incorrect");
      return;
    }
    game.centrifuge.feedbackText = "SELECT A DENSITY DRUM FIRST";
    game.centrifuge.feedbackKind = "incorrect";
    game.centrifuge.feedbackTime = 0.75;
    playGameSound("incorrect");
    return;
  }

  game.centrifuge.activationCooldown = 0.85;
  game.centrifuge.feedbackTime = 0.75;

  if (game.currentLevel === 5) {
    const level = game.levelFive;
    const stage = getLevelFiveStage();
    const ore = getCurrentLevelFiveOre();
    const requiredNode = getLevelFiveRequiredNode(ore, stage);
    const machine = level.machines[level.selectedMachine];
    const correctCombination =
      game.centrifuge.selectedNode === requiredNode
      && game.centrifuge.selectedDrum === ore.density
      && (stage !== 3 || level.selectedMachine === ore.machine);
    triggerCentrifugeActivation(correctCombination ? "correct" : "incorrect");
    setDensityFeedback(ore, game.centrifuge.selectedDrum, correctCombination);

    if (correctCombination) {
      level.collected += 1;
      level.oreIndex += 1;
      startOreAnimation();
      level.oreTimeRemaining = LEVEL_FIVE_ORE_TIME_LIMIT;
      level.resinPressure = Math.max(0, level.resinPressure - 5);
      game.centrifuge.feedbackKind = "correct";
      game.centrifuge.feedbackText = "ORE SEPARATED";
      level.warningText = `ORE ${level.collected}/${LEVEL_FIVE_TARGET} PROCESSED`;
      level.warningTime = 1.2;
      playGameSound("oreCollection");
      advanceLevelFiveConveyor(stage);
      if (level.collected === 20) startLevelFiveStageThree();
      if (level.collected >= LEVEL_FIVE_TARGET) completeLevelFive();
      return;
    }

    recordLevelFiveMistake("incorrect");
    if (stage === 3 && machine) {
      machine.damage = Math.min(100, machine.damage + LEVEL_FOUR_WRONG_DAMAGE);
      if (machine.damage >= 100) game.failLevel();
    }
    game.centrifuge.feedbackKind = "incorrect";
    game.centrifuge.feedbackText = "INCORRECT ORE ROUTE";
    level.warningText = `INCORRECT PROCESSING · CORE STABILITY ${level.coreStability}%`;
    level.warningTime = 1.5;
    playGameSound("incorrect");
    advanceLevelFiveConveyor(stage);
    return;
  }

  if (game.currentLevel === 2) {
    const level = game.levelTwo;
    const ore = getCurrentLevelTwoOre();
    const requiredNode = getLevelTwoRequiredNode(ore);
    const correctCombination =
      game.centrifuge.selectedNode === requiredNode
      && game.centrifuge.selectedDrum === ore.density;
    triggerCentrifugeActivation(correctCombination ? "correct" : "incorrect");
    setDensityFeedback(ore, game.centrifuge.selectedDrum, correctCombination);

    if (correctCombination) {
      level.collected += 1;
      level.oreIndex += 1;
      startOreAnimation();
      game.centrifuge.feedbackKind = "correct";
      game.centrifuge.feedbackText = `CORRECT · ${ore.name.toUpperCase()} PROCESSED`;
      level.warningText = "";
      level.warningTime = 0;
      playGameSound("oreCollection");
      advanceLevelTwoConveyor();
      if (level.collected >= LEVEL_TWO_TARGET) game.completeLevel();
      return;
    }

    recordLevelTwoError("incorrect");
    game.centrifuge.feedbackKind = "incorrect";
    game.centrifuge.feedbackText = `WRONG ROUTE · NODE ${["A", "B", "C"][requiredNode]} / ${ore.density.toUpperCase()}`;
    level.warningText = "INCORRECT ORE ROUTE · MISTAKE COUNTED";
    level.warningTime = 1.5;
    playGameSound("incorrect");
    advanceLevelTwoConveyor();
    return;
  }

  if (game.currentLevel === 4) {
    const level = game.levelFour;
    const ore = getCurrentLevelFourOre();
    const machine = level.machines[level.selectedMachine];
    const correctCombination =
      game.centrifuge.selectedNode === ore.node
      && game.centrifuge.selectedDrum === ore.density
      && level.selectedMachine === ore.machine;
    triggerCentrifugeActivation(correctCombination ? "correct" : "incorrect");
    setDensityFeedback(ore, game.centrifuge.selectedDrum, correctCombination);

    if (correctCombination) {
      level.collected += 1;
      level.oreIndex += 1;
      startOreAnimation();
      level.oreTimeRemaining = LEVEL_FOUR_ORE_TIME_LIMIT;
      game.centrifuge.feedbackKind = "correct";
      game.centrifuge.feedbackText = `ORE PROCESSED BY MACHINE ${machine.name}`;
      level.warningText = "";
      level.warningTime = 0;
      playGameSound("oreCollection");
      if (level.collected >= LEVEL_FOUR_TARGET) game.completeLevel();
      return;
    }

    level.mistakes += 1;
    machine.damage = Math.min(100, machine.damage + LEVEL_FOUR_WRONG_DAMAGE);
    level.warningText = `WRONG COMBINATION · MACHINE ${machine.name} DAMAGED`;
    level.warningTime = 1.5;
    game.centrifuge.feedbackKind = "incorrect";
    game.centrifuge.feedbackText = "WRONG ORE COMBINATION";
    if (level.mistakes + level.missed >= LEVEL_FOUR_MAX_ERRORS || machine.damage >= 100) {
      game.failLevel();
    }
    playGameSound("incorrect");
    return;
  }

  if (game.currentLevel === 3) {
    const level = game.levelThree;
    const ore = getCurrentLevelThreeOre();
    const correctCombination =
      game.centrifuge.selectedNode === ore.node
      && game.centrifuge.selectedDrum === ore.density;
    triggerCentrifugeActivation(correctCombination ? "correct" : "incorrect");
    setDensityFeedback(ore, game.centrifuge.selectedDrum, correctCombination);

    if (correctCombination) {
      level.collected += 1;
      level.resinPressure = Math.max(
        0,
        level.resinPressure - LEVEL_THREE_SUCCESS_PRESSURE_REDUCTION,
      );
      advanceLevelThreeOre();
      game.centrifuge.feedbackKind = "correct";
      level.feedbackText = `ORE PROCESSED · PRESSURE −${LEVEL_THREE_SUCCESS_PRESSURE_REDUCTION}%`;
      level.feedbackTime = 1.3;
      game.centrifuge.feedbackText = "CORRECT ORE PROCESSED";
      game.centrifuge.feedbackKind = "correct";
      playGameSound("oreCollection");
      if (level.collected >= LEVEL_THREE_TARGET) {
        game.completeLevel();
      }
      return;
    }

    level.feedbackText = `WRONG COMBINATION · ${ore.density.toUpperCase()} / NODE ${["A", "B", "C"][ore.node]}`;
    level.feedbackTime = 1.4;
    game.centrifuge.feedbackKind = "incorrect";
    game.centrifuge.feedbackText = "WRONG ORE COMBINATION";
    recordLevelThreeError("incorrect");
    playGameSound("incorrect");
    return;
  }

  if (game.currentLevel === 1) {
    const ore = getCurrentLevelOneOre();
    const correctCombination =
      game.centrifuge.selectedNode === ore.node
      && game.centrifuge.selectedDrum === ore.density;
    triggerCentrifugeActivation(correctCombination ? "correct" : "incorrect");
    setDensityFeedback(ore, game.centrifuge.selectedDrum, correctCombination);

    if (correctCombination) {
      game.levelOne.collected += 1;
      game.levelOne.oreIndex += 1;
      startOreAnimation();
      game.centrifuge.feedbackKind = "correct";
      game.centrifuge.feedbackText = `CORRECT · ${ore.name.toUpperCase()} COLLECTED`;
      playGameSound("oreCollection");

      if (game.levelOne.collected >= LEVEL_ONE_TARGET) {
        game.completeLevel();
      } else {
        const nextOre = getCurrentLevelOneOre();
        game.notice = `NEXT ORE: ${nextOre.name}`;
        game.noticeTime = 1.5;
      }
      return;
    }

    game.levelOne.mistakes += 1;
    game.centrifuge.feedbackKind = "incorrect";
    const requiredNode = ["A", "B", "C"][ore.node];
    game.centrifuge.feedbackText =
      `WRONG COMBO · REQUIRED NODE ${requiredNode} / ${ore.density.toUpperCase()}`
      + ` · MISTAKE ${game.levelOne.mistakes}/${LEVEL_ONE_MAX_MISTAKES}`;
    playGameSound("incorrect");

    if (game.levelOne.mistakes >= LEVEL_ONE_MAX_MISTAKES) {
      game.failLevel();
    }
    return;
  }

  const drumLabel = game.centrifuge.selectedDrum.toUpperCase();
  const nodeLabel = ["A", "B", "C"][game.centrifuge.selectedNode];
  triggerCentrifugeActivation("neutral");
  game.centrifuge.feedbackKind = "";
  game.centrifuge.feedbackText = `${drumLabel} DRUM ACTIVATED AT NODE ${nodeLabel}`;
  playUiSound(760);
}

function updateCanvasCursor() {
  if (!canvas) return;
  let pointerOverGameplayControl = false;
  if (game.state === GAME_STATES.PLAYING && game.input.mouse.inside) {
    pointerOverGameplayControl = game.centrifuge.machineBounds?.some((bounds) =>
      isPointInside(game.input.mouse, bounds)
    ) || game.centrifuge.nodeBounds?.some((bounds) =>
      isPointInside(game.input.mouse, bounds)
    ) || game.centrifuge.drumBounds?.some((bounds) =>
      isPointInside(game.input.mouse, bounds)
    );
  }
  canvas.style.cursor = game.input.mouse.inside
    && (findButtonAtPointer() || pointerOverGameplayControl)
    ? "pointer"
    : "default";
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

  if (game.state === GAME_STATES.PLAYING) {
    if (event.code === "ArrowLeft" || event.code === "ArrowRight") {
      const direction = event.code === "ArrowRight" ? 1 : -1;
      game.centrifuge.selectedNode = (
        game.centrifuge.selectedNode + direction + 3
      ) % 3;
      game.centrifuge.feedbackText = "";
      event.preventDefault();
      return;
    }

    if (event.code === "Digit1" || event.code === "Digit2" || event.code === "Digit3") {
      game.centrifuge.selectedNode = Number(event.code.slice(-1)) - 1;
      game.centrifuge.feedbackText = "";
      event.preventDefault();
      return;
    }

    if (event.code === "Digit7" || event.code === "Digit8" || event.code === "Digit9") {
      const drumByDigit = {
        Digit7: "light",
        Digit8: "medium",
        Digit9: "heavy",
      };
      game.centrifuge.selectedDrum = drumByDigit[event.code];
      game.centrifuge.densityFeedback = null;
      game.centrifuge.feedbackText = `${game.centrifuge.selectedDrum.toUpperCase()} DRUM SELECTED`;
      game.centrifuge.feedbackKind = "";
      game.centrifuge.feedbackTime = 0.75;
      playUiSound(560);
      event.preventDefault();
      return;
    }

    if (
      (game.currentLevel === 4 || game.currentLevel === 5 && getLevelFiveStage() === 3)
      && (event.code === "Digit4" || event.code === "Digit5" || event.code === "Digit6")
    ) {
      const selectedMachine = Number(event.code.slice(-1)) - 4;
      if (game.currentLevel === 4) game.levelFour.selectedMachine = selectedMachine;
      else game.levelFive.selectedMachine = selectedMachine;
      event.preventDefault();
      return;
    }

    if (game.currentLevel === 4 && event.code === "KeyR") {
      beginMachineRepair();
      event.preventDefault();
      return;
    }

    if (game.currentLevel === 5 && getLevelFiveStage() === 3 && event.code === "KeyR") {
      beginLevelFiveRepair();
      event.preventDefault();
      return;
    }

    if (event.code === "Space" || event.code === "KeyE") {
      activateSelectedDrum();
      event.preventDefault();
      return;
    }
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
  if (
    game.state === GAME_STATES.PLAYING
    && (game.currentLevel === 4 || game.currentLevel === 5 && getLevelFiveStage() === 3)
  ) {
    const machineBounds = game.centrifuge.machineBounds || [];
    for (const bounds of machineBounds) {
      if (isPointInside(game.input.mouse, bounds)) {
        const machineState = game.currentLevel === 4 ? game.levelFour : game.levelFive;
        machineState.selectedMachine = bounds.machineIndex;
        game.centrifuge.feedbackText = `MACHINE ${machineState.machines[bounds.machineIndex].name} SELECTED`;
        game.centrifuge.feedbackKind = "";
        game.centrifuge.feedbackTime = 0.75;
        playUiSound(520);
        return;
      }
    }
  }
  if (game.state === GAME_STATES.PLAYING) {
    for (let index = 0; index < game.centrifuge.nodeBounds.length; index += 1) {
      if (isPointInside(game.input.mouse, game.centrifuge.nodeBounds[index])) {
        game.centrifuge.selectedNode = index;
        game.centrifuge.feedbackText = "";
        playUiSound(430 + index * 90);
        return;
      }
    }

    for (const drum of game.centrifuge.drumBounds) {
      if (isPointInside(game.input.mouse, drum)) {
        game.centrifuge.selectedDrum = drum.id;
        game.centrifuge.densityFeedback = null;
        game.centrifuge.feedbackText = `${drum.id.toUpperCase()} DRUM SELECTED`;
        game.centrifuge.feedbackTime = 0.75;
        playUiSound(560);
        return;
      }
    }
  }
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
