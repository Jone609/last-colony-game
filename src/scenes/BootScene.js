
export class BootScene extends Phaser.Scene {
  constructor() {
    super("BootScene");
  }

  create() {
    this.cameras.main.setBackgroundColor("#151b18");

    const { width, height } = this.scale;

    this.add.text(width / 2, height / 2 - 35, "THE LAST COLONY", {
      fontFamily: "Arial",
      fontSize: "28px",
      fontStyle: "bold",
      color: "#e8dfc9",
      letterSpacing: 3
    }).setOrigin(0.5);

    this.add.text(width / 2, height / 2 + 10, "最后的殖民地", {
      fontFamily: "Arial",
      fontSize: "18px",
      color: "#aeb99c"
    }).setOrigin(0.5);

    this.add.text(width / 2, height / 2 + 55, "正在建立新的世界……", {
      fontFamily: "Arial",
      fontSize: "12px",
      color: "#788775"
    }).setOrigin(0.5);

    this.time.delayedCall(1000, () => {
      this.scene.start("WorldScene");
    });
  }
}
