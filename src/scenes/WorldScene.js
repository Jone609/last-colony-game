
export class WorldScene extends Phaser.Scene {
  constructor() {
    super("WorldScene");
    this.worldSize = 2400;
    this.tileSize = 48;
    this.dragging = false;
    this.lastPointer = null;
  }

  create() {
    this.createTerrain();
    this.createForest();
    this.createBase();
    this.createCamera();
    this.createControls();

    this.add.text(24, 24, "THE LAST COLONY", {
      fontSize: "18px",
      fontStyle: "bold",
      color: "#f0e8d5"
    }).setScrollFactor(0).setDepth(100);

    this.add.text(24, 50, "第一片殖民地 · 第一天", {
      fontSize: "12px",
      color: "#c4cbb5"
    }).setScrollFactor(0).setDepth(100);
  }

  createTerrain() {
    const g = this.add.graphics();
    const size = this.worldSize;
    const tile = this.tileSize;

    g.fillStyle(0x526b45, 1);
    g.fillRect(0, 0, size, size);

    let seed = 78231;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let y = 0; y < size; y += tile) {
      for (let x = 0; x < size; x += tile) {
        const colors = [
          0x61794d, 0x5c754a, 0x687e52,
          0x566f46, 0x63794e
        ];

        g.fillStyle(colors[Math.floor(random() * colors.length)], 1);
        g.fillRect(x, y, tile, tile);

        for (let i = 0; i < 5; i++) {
          const px = x + random() * tile;
          const py = y + random() * tile;
          g.fillStyle(0x87946a, 0.22);
          g.fillCircle(px, py, 1.5 + random() * 2);
        }
      }
    }

    // 一条穿过地图的泥土小路
    g.lineStyle(44, 0x927b59, 1);
    g.beginPath();
    g.moveTo(0, 1320);
    g.lineTo(700, 1320);
    g.lineTo(1050, 1100);
    g.lineTo(1700, 1100);
    g.lineTo(2400, 900);
    g.strokePath();

    g.lineStyle(3, 0xb39a70, 0.35);
    g.beginPath();
    g.moveTo(0, 1320);
    g.lineTo(700, 1320);
    g.lineTo(1050, 1100);
    g.lineTo(1700, 1100);
    g.lineTo(2400, 900);
    g.strokePath();

    g.setDepth(-10);
  }

  createForest() {
    let seed = 19283;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < 125; i++) {
      const x = 80 + random() * 2240;
      const y = 80 + random() * 2240;

      // 为基地和道路留出空间
      const nearBase = Phaser.Math.Distance.Between(x, y, 1200, 1200) < 270;
      const nearRoad = Math.abs(y - 1320) < 75;

      if (nearBase || nearRoad) continue;

      const tree = this.add.container(x, y);

      const shadow = this.add.ellipse(5, 12, 42, 18, 0x263523, 0.3);
      const trunk = this.add.rectangle(0, 5, 9, 22, 0x60462d);
      const leavesBack = this.add.circle(0, -12, 24, 0x304b31);
      const leaves = this.add.circle(-4, -19, 20, 0x496a3d);
      const highlight = this.add.circle(-10, -25, 8, 0x71834a, 0.7);

      tree.add([shadow, trunk, leavesBack, leaves, highlight]);
      tree.setDepth(y);
    }

    for (let i = 0; i < 35; i++) {
      const x = 100 + random() * 2200;
      const y = 100 + random() * 2200;

      const rock = this.add.container(x, y);
      rock.add([
        this.add.ellipse(0, 8, 38, 15, 0x303b30, 0.3),
        this.add.ellipse(0, 0, 30, 21, 0x777c70),
        this.add.ellipse(-6, -5, 12, 7, 0xa4a697, 0.65)
      ]);
      rock.setDepth(y);
    }
  }

  createBase() {
    const x = 1200;
    const y = 1200;

    // 基地中心平台
    this.add.ellipse(x, y + 30, 440, 280, 0x394431, 0.25)
      .setDepth(y - 1);

    this.add.rectangle(x, y, 330, 210, 0x8b785c)
      .setDepth(y);

    this.add.rectangle(x, y, 310, 190, 0x9b896b)
      .setDepth(y + 1);

    // 初始营地建筑
    this.createBuilding(x - 85, y - 35, "指挥中心", 0x8b6745);
    this.createBuilding(x + 90, y - 30, "临时仓库", 0x786044);

    // 篝火
    this.add.circle(x, y + 65, 13, 0xe7a64b)
      .setDepth(y + 5);

    this.add.circle(x, y + 65, 6, 0xffdf83)
      .setDepth(y + 6);

    this.add.text(x, y + 155, "初始营地", {
      fontSize: "22px",
      color: "#ffffff",
      stroke: "#293326",
      strokeThickness: 4
    }).setOrigin(0.5).setDepth(y + 10);
  }

  createBuilding(x, y, name, color) {
    const building = this.add.container(x, y);

    building.add([
      this.add.ellipse(4, 28, 130, 24, 0x30372c, 0.3),
      this.add.rectangle(0, 0, 105, 65, color),
      this.add.triangle(0, -37, -65, 0, 65, 0, 0x493c30),
      this.add.rectangle(0, 8, 18, 30, 0x45372a),
      this.add.rectangle(-32, -7, 19, 18, 0xb7b28b)
    ]);

    building.setDepth(y);

    this.add.text(x, y + 58, name, {
      fontSize: "13px",
      color: "#ffffff",
      stroke: "#293326",
      strokeThickness: 3
    }).setOrigin(0.5).setDepth(y + 1);
  }

  createCamera() {
    const camera = this.cameras.main;

    camera.setBounds(0, 0, this.worldSize, this.worldSize);
    camera.centerOn(1200, 1200);
    camera.setZoom(0.85);

    this.cameraTarget = camera;
  }

  createControls() {
    this.input.on("pointerdown", pointer => {
      this.dragging = true;
      this.lastPointer = { x: pointer.x, y: pointer.y };
    });

    this.input.on("pointerup", () => {
      this.dragging = false;
      this.lastPointer = null;
    });

    this.input.on("pointermove", pointer => {
      if (!this.dragging || !pointer.isDown || !this.lastPointer) return;

      const dx = pointer.x - this.lastPointer.x;
      const dy = pointer.y - this.lastPointer.y;

      this.cameraTarget.scrollX -= dx / this.cameraTarget.zoom;
      this.cameraTarget.scrollY -= dy / this.cameraTarget.zoom;

      this.lastPointer = { x: pointer.x, y: pointer.y };
    });

    this.input.on("wheel", (pointer, objects, dx, dy) => {
      const nextZoom = Phaser.Math.Clamp(
        this.cameraTarget.zoom - dy * 0.001,
        0.45,
        1.6
      );
      this.cameraTarget.setZoom(nextZoom);
    });
  }
}
