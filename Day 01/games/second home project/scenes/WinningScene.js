class WinningScene extends Scene{
    constructor(){
        super("#150421")
        
        const gameWonText = new RectGameObject("Game Won Text", [], "UI")
        gameWonText.addComponent(new TextLabel(), {text: "You Win!", textAlign: "center", textBaseLine: "middle", font: "32px sans", fillStyle: "white"})
        gameWonText.transform.useLetterBoxing = true
        gameWonText.transform.anchorMin = new Vector2(0.5, 0.25)
        gameWonText.transform.anchorMax = new Vector2(0.5, 0.25)
        gameWonText.transform.offsetLowerRight = new Vector2(3, 3)
        gameWonText.transform.useLetterBoxing = true
        this.instantiate(gameWonText)

        const restartGameInstructions = new RectGameObject("Restart Game Instructions", [], "UI")
        restartGameInstructions.addComponent(new TextLabel(), {text: "Press [ENTER] to return to starting screen", textAlign: "center", textBaseLine: "middle", font: "18px sans", fillStyle: "white"})
        restartGameInstructions.transform.useLetterBoxing = true
        restartGameInstructions.transform.anchorMin = new Vector2(0.5, 0.3)
        restartGameInstructions.transform.anchorMax = new Vector2(0.5, 0.3)
        restartGameInstructions.transform.offsetLowerRight = new Vector2(2, 2)
        restartGameInstructions.transform.useLetterBoxing = true
        this.instantiate(restartGameInstructions)

        const debugSceneController = new GameObject("DEBUG Scene Controller", [], "UI")
        debugSceneController.addComponent(new DEBUGSceneController())
        this.instantiate(debugSceneController)
    }
}
