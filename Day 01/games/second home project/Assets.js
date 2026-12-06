class Assets {
    static mainShip = [
        new Vector2(0, 0),
        new Vector2(40, 20),
        new Vector2(0, 40),
        new Vector2(10, 20)
    ]

    static laser = [
        new Vector2(65, 35),
        new Vector2(125, 40),
        new Vector2(65, 45),
        new Vector2(80, 40)
    ]

    static alienBoss = [
        new Vector2(40, 0),
        new Vector2(100, 0),
        new Vector2(100, 10),
        new Vector2(140, 10),
        new Vector2(140, 20),
        new Vector2(160, 20),
        new Vector2(160, 40),
        new Vector2(180, 40),
        new Vector2(180, 20),
        new Vector2(200, 20),
        new Vector2(200, 40),
        new Vector2(180, 40),
        new Vector2(180, 60),
        new Vector2(160, 60),
        new Vector2(160, 140),
        new Vector2(180, 140),
        new Vector2(180, 160),
        new Vector2(200, 160),
        new Vector2(200, 180),
        new Vector2(180, 180),
        new Vector2(180, 160),
        new Vector2(160, 160),
        new Vector2(160, 180),
        new Vector2(140, 180),
        new Vector2(140, 190),
        new Vector2(100, 190),
        new Vector2(100, 200),
        new Vector2(40, 200),
        new Vector2(40, 180),
        new Vector2(60, 180),
        new Vector2(60, 160),
        new Vector2(40, 160),
        new Vector2(40, 150),
        new Vector2(10, 150),
        new Vector2(10, 120),
        new Vector2(40, 120),
        new Vector2(40, 80),
        new Vector2(10, 80),
        new Vector2(10, 50),
        new Vector2(40, 50),
        new Vector2(40, 40),
        new Vector2(60, 40),
        new Vector2(60, 20),
        new Vector2(40, 20)
    ]

    static arena = [
        new Vector2(0,0),
        new Vector2(1920, 0),
        new Vector2(1920, 980),
        new Vector2(0, 980)
        ]

    static enemyShip = [
        new Vector2(0, 40),
        new Vector2(60, 20),
        new Vector2(45, 33),
        new Vector2(60, 40),
        new Vector2 (45, 47),
        new Vector2(60, 60)
    ]

    static bossHealthBar = [
        new Vector2(0, 0),
        new Vector2(Globals.bossHealth, 0),
        new Vector2(Globals.bossHealth, 25),
        new Vector2(0, 25)
    ]

    static heart = [
        new Vector2(0, 20),
        new Vector2(25, 0),
        new Vector2(50, 20),
        new Vector2(75, 0),
        new Vector2(100, 20),
        new Vector2(90, 55),
        new Vector2(50, 90),
        new Vector2(10, 55)
    ]

    static speedArrow = [
        new Vector2 (0, 0),
        new Vector2 (30, 20),
        new Vector2 (0, 40),
        new Vector2 (0, 30),
        new Vector2 (15, 20),
        new Vector2 (0, 1)
    ]

    static cross = [
        new Vector2(0, 10),
        new Vector2(10, 10),
        new Vector2(10, 0),
        new Vector2(20, 0),
        new Vector2(20, 10),
        new Vector2(30, 10),
        new Vector2(30, 20),
        new Vector2(20, 20),
        new Vector2(20, 30),
        new Vector2(10, 30),
        new Vector2(10, 20),
        new Vector2(0, 20)
    ]

    static shield = [
        new Vector2(0, 0),
        new Vector2(10, 5),
        new Vector2(25, 0),
        new Vector2(40, 5),
        new Vector2(50, 0),
        new Vector2(50, 20),
        new Vector2(45, 40),
        new Vector2(25, 60),
        new Vector2(5, 40),
        new Vector2(0, 20)
    ]

    static star = [
        new Vector2(0, 40),
        new Vector2(40, 40),
        new Vector2(60, 0),
        new Vector2(80, 40),
        new Vector2(120, 40),
        new Vector2(90, 70),
        new Vector2(100, 110),
        new Vector2(60, 90),
        new Vector2(20, 110),
        new Vector2(30, 70)
    ]

    static square  = [
      new Vector2(1, 1),
      new Vector2(-1, 1),
      new Vector2(-1, -1),
      new Vector2(1, -1)
    ]

    static rectangle = [
        new Vector2(0, 0),
        new Vector2(1000, 0),
        new Vector2(1000, 80),
        new Vector2(0, 80)
    ]

    static skull = [
        new Vector2(0, 16),
        new Vector2(8, 4),
        new Vector2(20, 0),
        new Vector2(52, 0),
        new Vector2(64, 4),
        new Vector2(72, 16),
        new Vector2(72, 48),
        new Vector2(64, 56),
        new Vector2(56, 60),
        new Vector2(56, 76),
        new Vector2(48, 80),
        new Vector2(48, 68),
        new Vector2(40, 68),
        new Vector2(40, 80),
        new Vector2(32, 80),
        new Vector2(32, 68),
        new Vector2(24, 68),
        new Vector2(24, 80),
        new Vector2(16, 76),
        new Vector2(16, 60),
        new Vector2(8, 56),
        new Vector2(0, 48)
    ]

    static skullEye = [
        new Vector2(-16, -8),
        new Vector2(-15, -12),
        new Vector2(-12, -15),
        new Vector2(-8, -16),
        new Vector2(8, -16),
        new Vector2(12, -15),
        new Vector2(15, -12),
        new Vector2(16, -8),
        new Vector2(16, 8),
        new Vector2(15, 12),
        new Vector2(12, 15),
        new Vector2(8, 16),
        new Vector2(-8, 16),
        new Vector2(-12, 15),
        new Vector2(-15, 12),
        new Vector2(-16, 8)
    ]

    static skullNose = [
        new Vector2(-8, 8),
        new Vector2(0, -8),
        new Vector2(8, 8),
        new Vector2(0, 4)
    ]
}

// M 120 60 L 280 60 L 280 80 L 310 90 L 320 120 L 320 200 L 310 230 L 280 240 L 280 220 L 300 210 L 300 110 L 280 100 L 280 260 L 260 280 L 240 300 L 210 310 L 210 320 L 280 330 L 280 340 L 120 340 L 120 330 L 190 320 L 190 310 L 160 300 L 140 280 L 120 260 L 120 240 L 90 230 L 80 200 L 80 120 L 100 90 L 120 80 L 120 100 L 100 110 L 100 210 L 120 220
