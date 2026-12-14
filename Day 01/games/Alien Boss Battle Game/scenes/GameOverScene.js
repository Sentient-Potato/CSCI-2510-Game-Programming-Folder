class GameOverScene extends Scene{
    constructor(){
        super("#150421")
        const gameOverText = new RectGameObject("Game Over Text", [], "UI")
        gameOverText.addComponent(new TextLabel(), {text: "Game Over!", textAlign: "center", textBaseLine: "middle", font: "32px sans", fillStyle: "white"})
        gameOverText.transform.useLetterBoxing = true
        gameOverText.transform.anchorMin = new Vector2(0.5, 0.25)
        gameOverText.transform.anchorMax = new Vector2(0.5, 0.25)
        gameOverText.transform.offsetLowerRight = new Vector2(3, 3)
        this.instantiate(gameOverText)

        const restartGameInstructions = new RectGameObject("Restart Game Instructions", [], "UI")
        restartGameInstructions.addComponent(new TextLabel(), {text: "Press [ENTER] to return to starting screen", textAlign: "center", textBaseLine: "middle", font: "18px sans", fillStyle: "white"})
        restartGameInstructions.transform.useLetterBoxing = true
        restartGameInstructions.transform.anchorMin = new Vector2(0.5, 0.3)
        restartGameInstructions.transform.anchorMax = new Vector2(0.5, 0.3)
        restartGameInstructions.transform.offsetLowerRight = new Vector2(2, 2)
        this.instantiate(restartGameInstructions)

        const skullIcon = new RectGameObject("Skull Base", [], "UI")
        skullIcon.addComponent(new TextLabel(), {text: "💀", textAlign: "center", textBaseLine: "middle"})
        skullIcon.transform.useLetterBoxing = true
        skullIcon.transform.anchorMin = new Vector2(0.48, 0.58)
        skullIcon.transform.anchorMax = new Vector2(0.48, 0.58)
        skullIcon.transform.offsetLowerRight = new Vector2(35, 35)
        this.instantiate(skullIcon)

        const pointsText = new RectGameObject("Points Text", [], "UI")
        pointsText.addComponent(new TextLabel(), {text: "Points Earned: " + Globals.points, textAlign: "center", textBaseLine: "middle", font: "20px sans", fillStyle: "white"})
        pointsText.transform.useLetterBoxing = true
        pointsText.transform.anchorMin = new Vector2(0.5, 0.73)
        pointsText.transform.anchorMax = new Vector2(0.5, 0.73)
        pointsText.transform.offsetLowerRight = new Vector2(2, 2)
        this.instantiate(pointsText)

        const gameOverSceneController = new GameObject("Game Over Scene Controller", [], "UI")
        gameOverSceneController.addComponent(new GameOverSceneController())
        this.instantiate(gameOverSceneController)
    }
}
