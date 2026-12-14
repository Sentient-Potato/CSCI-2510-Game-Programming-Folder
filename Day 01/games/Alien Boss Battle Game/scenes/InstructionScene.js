class InstructionScene extends Scene{
    constructor(){
        super("#150421")

        const instructionTitle = new RectGameObject("Instruction Text", [], "UI")
        instructionTitle.addComponent(new TextLabel(), {text: "How to Play!", textAlign: "center", textBaseLine: "middle", font: "32px sans", fillStyle: "white"})
        instructionTitle.transform.anchorMin = new Vector2(0.5, 0.1)
        instructionTitle.transform.anchorMax = new Vector2(0.5, 0.1)
        instructionTitle.transform.offsetLowerRight = new Vector2(3, 3)
        instructionTitle.transform.useLetterBoxing = true
        this.instantiate(instructionTitle)

        const instructionText = new RectGameObject("Instructions", [], "UI")
        instructionText.addComponent(new MultiLineTextLabel(), {text: "Use [WASD] or your arrow keys to move. Hold [SPACE] to fire your lasers.", textAlign: "center", textBaseLine: "middle", font: "16px sans", fillStyle: "white"})
        instructionText.transform.anchorMin = new Vector2(0.5, 0.3)
        instructionText.transform.anchorMax = new Vector2(0.5, 0.3)
        instructionText.transform.offsetLowerRight = new Vector2(3, 3)
        instructionText.transform.useLetterBoxing = true
        this.instantiate(instructionText)

        const instructionTextTwo = new RectGameObject("Instructions", [], "UI")
        instructionTextTwo.addComponent(new MultiLineTextLabel(), {text: "Power-Ups will spawn occasionally on the map. Run into them for a short boost!", textAlign: "center", textBaseLine: "middle", font: "16px sans", fillStyle: "white"})
        instructionTextTwo.transform.anchorMin = new Vector2(0.5, 0.4)
        instructionTextTwo.transform.anchorMax = new Vector2(0.5, 0.4)
        instructionTextTwo.transform.offsetLowerRight = new Vector2(3, 3)
        instructionTextTwo.transform.useLetterBoxing = true
        this.instantiate(instructionTextTwo)

        const instructionTextThree = new RectGameObject("Instructions", [], "UI")
        instructionTextThree.addComponent(new TextLabel(), {text: "Hit the boss or kill its minions for points!", textAlign: "center", textBaseLine: "middle", font: "16px sans", fillStyle: "white"})
        instructionTextThree.transform.anchorMin = new Vector2(0.5, 0.5)
        instructionTextThree.transform.anchorMax = new Vector2(0.5, 0.5)
        instructionTextThree.transform.offsetLowerRight = new Vector2(3, 3)
        instructionTextThree.transform.useLetterBoxing = true
        this.instantiate(instructionTextThree)
        
        const startGameInstruction = new RectGameObject("Start Game Instructions", [], "UI")
        startGameInstruction.addComponent(new TextLabel(), {text: "Press [SPACE] to start", textAlign: "center", textBaseLine: "middle", font: "22px sans", fillStyle: "white"})
        startGameInstruction.transform.anchorMin = new Vector2(0.5, 0.9)
        startGameInstruction.transform.anchorMax = new Vector2(0.5, 0.9)
        startGameInstruction.transform.offsetLowerRight = new Vector2(3, 3)
        startGameInstruction.transform.useLetterBoxing = true
        this.instantiate(startGameInstruction)

        const instructionSceneController = new GameObject("Instruction Scene Controller", [], "UI")
        instructionSceneController.addComponent(new InstructionSceneController())
        this.instantiate(instructionSceneController)
    }
}