class GameOverScene extends Scene{
    constructor(){
        super("#150421")
        const gameOverText = new RectGameObject("Game Over Text", [], "UI")
        gameOverText.addComponent(new TextLabel(), {text: "Game Over!", textAlign: "center", textBaseLine: "middle", font: "32px sans", fillStyle: "white"})
        gameOverText.transform.useLetterBoxing = true
        gameOverText.transform.anchorMin = new Vector2(0.5, 0.25)
        gameOverText.transform.anchorMax = new Vector2(0.5, 0.25)
        gameOverText.transform.offsetLowerRight = new Vector2(3, 3)
        gameOverText.transform.useLetterBoxing = true
        this.instantiate(gameOverText)

        const restartGameInstructions = new RectGameObject("Restart Game Instructions", [], "UI")
        restartGameInstructions.addComponent(new TextLabel(), {text: "Press [ENTER] to return to starting screen", textAlign: "center", textBaseLine: "middle", font: "18px sans", fillStyle: "white"})
        restartGameInstructions.transform.useLetterBoxing = true
        restartGameInstructions.transform.anchorMin = new Vector2(0.5, 0.3)
        restartGameInstructions.transform.anchorMax = new Vector2(0.5, 0.3)
        restartGameInstructions.transform.offsetLowerRight = new Vector2(2, 2)
        restartGameInstructions.transform.useLetterBoxing = true
        this.instantiate(restartGameInstructions)

        const skullIcon = new RectGameObject("Skull Base", [], "UI")
        skullIcon.addComponent(new Polygon(), {fillStyle: "white", points: Assets.skull})
        skullIcon.transform.useLetterBoxing = true
        skullIcon.transform.anchorMin = new Vector2(0.407, 0.45)
        skullIcon.transform.anchorMax = new Vector2(0.407, 0.45)
        skullIcon.transform.offsetUpperLeft = new Vector2(-3, -3)
        skullIcon.transform.offsetLowerRight = new Vector2(3, 3)
        this.instantiate(skullIcon)
        
        // const skullEye1 = new RectGameObject("Skull Eye 1", [], "UI")
        // skullEye1.addComponent(new Polygon(), {fillStyle: "#150421", points: Assets.skullEye})
        // skullEye1.transform.anchorMin = new Vector2(0.471, 0.55)
        // skullEye1.transform.anchorMax = new Vector2(0.471, 0.55)
        // skullEye1.transform.offsetLowerRight = new Vector2(3.5, 3.5)
        // this.instantiate(skullEye1)

        // const skullEye2 = new RectGameObject("Skull Eye 2", [], "UI")
        // skullEye2.addComponent(new Polygon(), {fillStyle: "#150421", points: Assets.skullEye})
        // skullEye2.transform.anchorMin = new Vector2(0.533, 0.55)
        // skullEye2.transform.anchorMax = new Vector2(0.533, 0.55)
        // skullEye2.transform.offsetLowerRight = new Vector2(3.5, 3.5)
        // this.instantiate(skullEye2)

        // const skullNose = new RectGameObject("Skull Nose", [], "UI")
        // skullNose.addComponent(new Polygon(), {fillStyle: "#150421", points: Assets.skullNose})
        // skullNose.transform.anchorMin = new Vector2(0.501, 0.635)
        // skullNose.transform.anchorMax = new Vector2(0.501, 0.635)
        // skullNose.transform.offsetLowerRight = new Vector2(5, 5)
        // this.instantiate(skullNose)

        const gameOverSceneController = new GameObject("Game Over Scene Controller", [], "UI")
        gameOverSceneController.addComponent(new GameOverSceneController())
        this.instantiate(gameOverSceneController)
        
        const debugSceneController = new GameObject("DEBUG Scene Controller", [], "UI")
        debugSceneController.addComponent(new DEBUGSceneController())
        this.instantiate(debugSceneController)
    }
}
