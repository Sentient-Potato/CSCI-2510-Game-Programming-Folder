class WinningScene extends Scene{
    constructor(){
        super("#150421")
        //this.instantiate(new MainController())
        const debugSceneController = new GameObject("DEBUG Scene Controller", [], "UI")
        debugSceneController.addComponent(new DEBUGSceneController())
        this.instantiate(debugSceneController)
    }
}
