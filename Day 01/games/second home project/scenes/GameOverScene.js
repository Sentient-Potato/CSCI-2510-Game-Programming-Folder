class GameOverScene extends Scene{
    constructor(){
        super("white")
        //this.instantiate(new MainController())
        const debugSceneController = new GameObject("DEBUG Scene Controller", [], "UI")
        debugSceneController.addComponent(new DEBUGSceneController())
        this.instantiate(debugSceneController)
    }
}
