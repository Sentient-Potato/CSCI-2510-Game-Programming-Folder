class WinningScene extends Scene{
    constructor(){
        super("#150421")
        
        const gameWonText = new RectGameObject("Game Won Text", [], "UI")
        gameWonText.addComponent(new TextLabel(), {text: "You Win!", textAlign: "center", textBaseLine: "middle", font: "32px sans", fillStyle: "white"})
        gameWonText.transform.useLetterBoxing = true
        gameWonText.transform.anchorMin = new Vector2(0.5, 0.25)
        gameWonText.transform.anchorMax = new Vector2(0.5, 0.25)
        gameWonText.transform.offsetLowerRight = new Vector2(3, 3)
        this.instantiate(gameWonText)

        const restartGameInstructions = new RectGameObject("Restart Game Instructions", [], "UI")
        restartGameInstructions.addComponent(new TextLabel(), {text: "Press [ENTER] to return to starting screen", textAlign: "center", textBaseLine: "middle", font: "18px sans", fillStyle: "white"})
        restartGameInstructions.transform.useLetterBoxing = true
        restartGameInstructions.transform.anchorMin = new Vector2(0.5, 0.3)
        restartGameInstructions.transform.anchorMax = new Vector2(0.5, 0.3)
        restartGameInstructions.transform.offsetLowerRight = new Vector2(2, 2)
        this.instantiate(restartGameInstructions)

        const pointsText = new RectGameObject("Points Text", [], "UI")
        pointsText.addComponent(new TextLabel(), {text: "Points Earned: " + Globals.points, textAlign: "center", textBaseLine: "middle", font: "20px sans", fillStyle: "white"})
        pointsText.transform.useLetterBoxing = true
        pointsText.transform.anchorMin = new Vector2(0.5, 0.73)
        pointsText.transform.anchorMax = new Vector2(0.5, 0.73)
        pointsText.transform.offsetLowerRight = new Vector2(2, 2)
        this.instantiate(pointsText)

        this.instantiate(new DEBUGGameObject())

        const star = new RectGameObject("Star", [], "UI")
        star.addComponent(new Polygon(), {fillStyle: "gold", points: Assets.star})
        star.transform.useLetterBoxing = true
        star.transform.anchorMin = new Vector2(0.5, 0.5)
        star.transform.anchorMax = new Vector2(0.5, 0.5)
        star.transform.offsetLowerRight = new Vector2(8, 8)
        this.instantiate(star)

        const gameOverSceneController = new GameObject("Game Over Scene Controller", [], "UI")
        gameOverSceneController.addComponent(new GameOverSceneController())
        this.instantiate(gameOverSceneController)
    }
}
