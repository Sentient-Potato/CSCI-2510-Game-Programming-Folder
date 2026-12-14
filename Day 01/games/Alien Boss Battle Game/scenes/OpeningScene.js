class OpeningScene extends Scene{
    constructor(){
        super("#150421")

        const openingText = new RectGameObject("Opening Text", [], "UI")
        openingText.addComponent(new TextLabel(), {text: "Basic Alien Boss Battle", textAlign: "center", textBaseLine: "middle", font: "28px sans", fillStyle: "white"})
        openingText.transform.anchorMin = new Vector2(0.5, 0.25)
        openingText.transform.anchorMax = new Vector2(0.5, 0.25)
        openingText.transform.offsetLowerRight = new Vector2(3, 3)
        openingText.transform.useLetterBoxing = true
        this.instantiate(openingText)

        const unnecessaryText = new RectGameObject("Unnecessary Text", [], "UI")
        unnecessaryText.addComponent(new TextLabel(), {text: "So basic that it hurts", textAlign: "center", textBaseLine: "middle", font: "14px sans", fillStyle: "white"})
        unnecessaryText.transform.anchorMin = new Vector2(0.5, 0.29)
        unnecessaryText.transform.anchorMax = new Vector2(0.5, 0.29)
        unnecessaryText.transform.offsetLowerRight = new Vector2(2, 2)
        unnecessaryText.transform.useLetterBoxing = true
        this.instantiate(unnecessaryText)

        const startGameInstruction = new RectGameObject("Start Game Instructions", [], "UI")
        startGameInstruction.addComponent(new TextLabel(), {text: "Press [SPACE] to start", textAlign: "center", textBaseLine: "middle", font: "22px sans", fillStyle: "white"})
        startGameInstruction.transform.anchorMin = new Vector2(0.5, 0.33)
        startGameInstruction.transform.anchorMax = new Vector2(0.5, 0.33)
        startGameInstruction.transform.offsetLowerRight = new Vector2(2, 2)
        startGameInstruction.transform.useLetterBoxing = true
        this.instantiate(startGameInstruction)

        const bossIcon = new RectGameObject("Title Boss Icon", [], "UI")
        bossIcon.addComponent(new Polygon(), {fillStyle: "#B80000", points: Assets.alienBoss})
        bossIcon.transform.anchorMin = new Vector2(0.55, 0.4)
        bossIcon.transform.anchorMax = new Vector2(0.55, 0.4)
        bossIcon.transform.offsetLowerRight = new Vector2(3, 3)
        this.instantiate(bossIcon)

        const playerIcon = new RectGameObject("Title Player Icon", [], "UI")
        playerIcon.addComponent(new Polygon(), {fillStyle: "pink", points: Assets.mainShip})
        playerIcon.transform.anchorMin = new Vector2(0.35, 0.55)
        playerIcon.transform.anchorMax = new Vector2(0.35, 0.55)
        playerIcon.transform.offsetLowerRight = new Vector2(3, 3)
        this.instantiate(playerIcon)

        const laserIcon = new RectGameObject("Title Laser Icon", [], "UI")
        laserIcon.addComponent(new Polygon(), {fillStyle: "lime", points: Assets.laser})
        laserIcon.transform.anchorMin = new Vector2(0.4, 0.55)
        laserIcon.transform.anchorMax = new Vector2(0.4, 0.55)
        laserIcon.transform.offsetLowerRight = new Vector2(1, 1.5)
        this.instantiate(laserIcon)

        const openingSceneControllerGameObject = new GameObject("Opening Scene Controller", [], "UI")
        openingSceneControllerGameObject.addComponent(new OpeningSceneController())
        this.instantiate(openingSceneControllerGameObject)
    }
}
