
import { BootScene } from "./scenes/BootScene.js";
import { WorldScene } from "./scenes/WorldScene.js";

const gameConfig = {
  type: Phaser.AUTO,
  parent: "game",
  backgroundColor: "#20291f",
  scale: {
    mode: Phaser.Scale.RESIZE,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: window.innerWidth,
    height: window.innerHeight
  },
  render: {
    antialias: true,
    pixelArt: false,
    roundPixels: true
  },
  input: {
    activePointers: 3
  },
  scene: [BootScene, WorldScene]
};

const game = new Phaser.Game(gameConfig);

window.addEventListener("contextmenu", event => {
  event.preventDefault();
});

console.log("The Last Colony game engine initialized.");
